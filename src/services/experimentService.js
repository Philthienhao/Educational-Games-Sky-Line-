import defaultExperiments from './experimentCatalog.json';
import nobookChemCatalog from '../data/nobookChemCatalog.json';
import { IDBStorageService } from './idbStorage';
import { CloudStorageService } from './cloudStorage';
import { StorageService } from './storage';

const EXPERIMENTS_KEY_PREFIX = 'gvd_user_experiments_';
const DELETED_EXP_KEY_PREFIX = 'gvd_deleted_exp_ids_';

export const ExperimentService = {
  /**
   * Get effective user ID
   */
  getUserId(userId) {
    if (userId) return userId;
    const current = StorageService.getCurrentUser();
    return current?.id || 'guest_user';
  },

  /**
   * Get summary counts for the integrated ChemLab 2.5D resource pack
   */
  getNobookStats() {
    const byGrade = {};
    const byTopic = {};
    let quizQuestions = 0;
    let embeddedCount = 0;
    for (const exp of nobookChemCatalog) {
      byGrade[exp.gradeKey] = (byGrade[exp.gradeKey] || 0) + 1;
      byTopic[exp.topic] = (byTopic[exp.topic] || 0) + 1;
      quizQuestions += exp.quizCount || 0;
      if (exp.embeddedUrl) embeddedCount += 1;
    }
    return {
      total: nobookChemCatalog.length,
      chemicals: 120,
      quizSets: nobookChemCatalog.length,
      quizQuestions,
      embeddedCount,
      byGrade,
      byTopic,
    };
  },

  /**
   * Lazy loaders for full chemical metadata & quiz bank (keeps initial bundle slim)
   */
  async loadNobookChemicals() {
    const mod = await import('../data/nobookChemicals.json');
    return mod.default || mod;
  },

  async loadNobookQuizzes() {
    const mod = await import('../data/nobookQuizzes.json');
    return mod.default || mod;
  },

  /**
   * Get all experiments for a given user (Legacy 3D catalog + ChemLab 2.5D catalog + Teacher's custom experiments)
   */
  getExperiments(userId) {
    const uid = this.getUserId(userId);
    const deletedIds = this.getDeletedExperimentIds(uid);

    let customExps = [];
    try {
      const stored = localStorage.getItem(`${EXPERIMENTS_KEY_PREFIX}${uid}`);
      if (stored) {
        customExps = JSON.parse(stored);
      }
    } catch (e) {
      console.warn("ExperimentService.getExperiments parse error:", e);
    }

    // Combine default 3D catalog + ChemLab 2.5D catalog + custom (deduplicated by id)
    const combined = [
      ...defaultExperiments,
      ...nobookChemCatalog,
      ...(Array.isArray(customExps) ? customExps : []),
    ];
    const seen = new Set();
    const unique = [];
    for (const exp of combined) {
      if (!exp || !exp.id || seen.has(exp.id) || deletedIds.includes(exp.id)) continue;
      seen.add(exp.id);
      unique.push(exp);
    }

    return unique;
  },

  /**
   * Save a new or edited experiment
   */
  async saveExperiment(userId, experiment) {
    const uid = this.getUserId(userId);
    if (!experiment.id) {
      experiment.id = `custom_exp_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    }
    experiment.userId = uid;
    experiment.updatedAt = new Date().toISOString();
    experiment.isCustomized = true;

    let customExps = [];
    try {
      const stored = localStorage.getItem(`${EXPERIMENTS_KEY_PREFIX}${uid}`);
      if (stored) customExps = JSON.parse(stored);
    } catch (e) {
      customExps = [];
    }

    const idx = customExps.findIndex(e => e.id === experiment.id);
    if (idx >= 0) {
      customExps[idx] = experiment;
    } else {
      customExps.push(experiment);
    }

    // 1. LocalStorage Sync
    localStorage.setItem(`${EXPERIMENTS_KEY_PREFIX}${uid}`, JSON.stringify(customExps));

    // 2. IndexedDB Sync
    try {
      await IDBStorageService.setItem(`${EXPERIMENTS_KEY_PREFIX}${uid}`, customExps);
    } catch (err) {
      console.warn("IDB save error for experiments:", err);
    }

    // 3. Cloud KV Sync
    try {
      await CloudStorageService.saveUserPrivateCloudData(uid, `experiments`, customExps);
    } catch (err) {
      console.warn("Cloud save error for experiments:", err);
    }

    return experiment;
  },

  /**
   * Delete an experiment for a teacher
   */
  async deleteExperiment(userId, expId) {
    const uid = this.getUserId(userId);
    const deletedIds = this.getDeletedExperimentIds(uid);
    if (!deletedIds.includes(expId)) {
      deletedIds.push(expId);
    }

    // Update deleted blacklist
    localStorage.setItem(`${DELETED_EXP_KEY_PREFIX}${uid}`, JSON.stringify(deletedIds));

    // Also remove from custom list if present
    let customExps = [];
    try {
      const stored = localStorage.getItem(`${EXPERIMENTS_KEY_PREFIX}${uid}`);
      if (stored) customExps = JSON.parse(stored);
    } catch (e) {}
    customExps = customExps.filter(e => e.id !== expId);
    localStorage.setItem(`${EXPERIMENTS_KEY_PREFIX}${uid}`, JSON.stringify(customExps));

    // Async IDB & Cloud sync
    try {
      await IDBStorageService.setItem(`${DELETED_EXP_KEY_PREFIX}${uid}`, deletedIds);
      await IDBStorageService.setItem(`${EXPERIMENTS_KEY_PREFIX}${uid}`, customExps);
      await CloudStorageService.saveUserPrivateCloudData(uid, `deleted_exp_ids`, deletedIds);
      await CloudStorageService.saveUserPrivateCloudData(uid, `experiments`, customExps);
    } catch (e) {}

    return true;
  },

  /**
   * Get deleted experiment IDs blacklist
   */
  getDeletedExperimentIds(userId) {
    const uid = this.getUserId(userId);
    try {
      const stored = localStorage.getItem(`${DELETED_EXP_KEY_PREFIX}${uid}`);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return [];
  },

  /**
   * Sync experiments from Cloud / IndexedDB on login
   */
  async syncAllUserData(userId) {
    const uid = this.getUserId(userId);
    try {
      const idbExps = await IDBStorageService.getItem(`${EXPERIMENTS_KEY_PREFIX}${uid}`);
      if (Array.isArray(idbExps) && idbExps.length > 0) {
        localStorage.setItem(`${EXPERIMENTS_KEY_PREFIX}${uid}`, JSON.stringify(idbExps));
      }
    } catch (e) {}
  }
};
