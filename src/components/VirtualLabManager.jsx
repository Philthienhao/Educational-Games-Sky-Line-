import React, { useState, useEffect } from 'react';
import { 
  FlaskConical, 
  Atom, 
  Dna, 
  Zap, 
  Search, 
  Plus, 
  Play, 
  Trash2, 
  Sparkles, 
  BookOpen, 
  Layers, 
  Filter, 
  CheckCircle2, 
  X,
  FileSpreadsheet,
  ArrowLeft
} from 'lucide-react';
import { ExperimentService } from '../services/experimentService';
import { InteractiveExperimentCanvas, detectExperimentInteractiveType } from './experiments/InteractiveExperimentCanvas';
import { NobookChemLabModal } from './experiments/NobookChemLabModal';

const TOPIC_OPTIONS = [
  { value: 'all', label: 'Tất cả chủ đề Hóa học' },
  { value: 'gas', label: 'Chất khí & Phi kim' },
  { value: 'metal', label: 'Kim loại & Dãy hoạt động' },
  { value: 'acid_base', label: 'Acid – Base – Muối – Phức chất' },
  { value: 'kinetics', label: 'Tốc độ – Cân bằng – Nhiệt' },
  { value: 'organic', label: 'Hóa học Hữu cơ' },
  { value: 'electro', label: 'Điện phân – Pin – Ăn mòn' },
];

const GRADE_TO_NOBOOK_KEY = {
  '8': 'khtn8',
  '9': 'khtn9',
  '10': 'hoa10',
  '11': 'hoa11',
  '12': 'hoa12',
};

const normalizeSearchText = (str) =>
  String(str || '')
    .toLowerCase()
    .replace(/lý/g, 'lí');

export function VirtualLabManager({ currentUser, onOpenGeoExperiments, onCheckTrialOrRun, onOpenUpgrade, onClose }) {
  const [experiments, setExperiments] = useState([]);
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedSource, setSelectedSource] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Interactive Lab Modal States
  const [activeExperiment, setActiveExperiment] = useState(null);
  const [activeNobookExp, setActiveNobookExp] = useState(null);

  const cleanupLabSession = () => {
    document.body.classList.remove('is-modal-open', 'is-game-playing', 'is-experiment-active', 'is-fullscreen');
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    } catch (e) {}
  };

  useEffect(() => {
    return () => {
      cleanupLabSession();
    };
  }, []);

  const handleCloseActiveExperiment = () => {
    setActiveExperiment(null);
    cleanupLabSession();
  };

  const handleCloseNobookLab = () => {
    setActiveNobookExp(null);
    cleanupLabSession();
  };

  const handleLaunchExperiment = (exp, extraProps = {}) => {
    if (!exp) return;
    const featId = exp.id || exp.interactiveType || 'virtual_lab';
    const featName = exp.title || 'Mô phỏng thí nghiệm';

    if (onCheckTrialOrRun && !onCheckTrialOrRun(featId, featName)) {
      return;
    }

    try {
      if (!document.fullscreenElement) {
        const docEl = document.documentElement;
        if (docEl.requestFullscreen) {
          docEl.requestFullscreen().catch(() => {});
        } else if (docEl.webkitRequestFullscreen) {
          docEl.webkitRequestFullscreen().catch(() => {});
        }
      }
    } catch (e) {}

    document.body.classList.add('is-modal-open', 'is-game-playing', 'is-experiment-active', 'is-fullscreen');

    if (exp.openFullCatalog || exp.interactiveType === 'nobook_chem_lab' || exp.source === 'nobook-chem-lab') {
      setActiveNobookExp({ ...exp, ...extraProps });
    } else {
      setActiveExperiment({ ...exp, ...extraProps });
    }
  };

  // Create Custom Experiment Modal State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newExp, setNewExp] = useState({
    title: '',
    subject: 'Hóa học',
    grade: 10,
    chapter: '',
    objective: '',
    equipment: '',
    steps: '',
    phenomenon: '',
    explanation: '',
    interactiveType: 'khtn_dynamic_lab'
  });

  useEffect(() => {
    loadExperiments();
  }, [currentUser]);

  const loadExperiments = () => {
    const list = ExperimentService.getExperiments(currentUser?.id);
    // KHTN only contains KHTN subjects (Hóa học, Vật lí, Sinh học, Khoa học tự nhiên).
    // Geography (Địa lí) has its own dedicated module, so exclude all Geography experiments here.
    const khtnOnlyList = list.filter(exp => 
      exp.subject !== 'Địa lí' && 
      exp.subject !== 'Địa lý' && 
      !exp.interactiveType?.startsWith('geo_')
    );
    setExperiments(khtnOnlyList);
  };

  const handleDelete = async (expId, title, e) => {
    e.stopPropagation();
    if (window.confirm(`Bạn có chắc chắn muốn xóa bài thí nghiệm "${title}" khỏi danh sách không?`)) {
      await ExperimentService.deleteExperiment(currentUser?.id, expId);
      loadExperiments();
    }
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    if (!newExp.title.trim()) return alert("Vui lòng nhập tên bài thí nghiệm!");

    const formatted = {
      ...newExp,
      grade: Number(newExp.grade),
      equipment: typeof newExp.equipment === 'string' ? newExp.equipment.split(',').map(s => s.trim()) : [],
      steps: typeof newExp.steps === 'string' ? newExp.steps.split('\n').map(s => s.trim()).filter(Boolean) : []
    };

    // Smart AI Auto-Detection for Experiment Type & Simulation Engine
    formatted.interactiveType = detectExperimentInteractiveType(formatted);

    await ExperimentService.saveExperiment(currentUser?.id, formatted);
    setIsCreateModalOpen(false);
    setNewExp({
      title: '',
      subject: 'Hóa học',
      grade: 10,
      chapter: '',
      objective: '',
      equipment: '',
      steps: '',
      phenomenon: '',
      explanation: '',
      interactiveType: 'khtn_dynamic_lab'
    });
    loadExperiments();
  };

  // Counts for source tabs/dropdowns
  const nobookCount = experiments.filter(exp => exp.source === 'nobook-chem-lab').length;
  const legacyCount = experiments.length - nobookCount;
  const hasActiveFilters =
    selectedGrade !== 'all' ||
    selectedSubject !== 'all' ||
    selectedSource !== 'all' ||
    selectedTopic !== 'all' ||
    searchTerm.trim() !== '';

  const resetFilters = () => {
    setSelectedGrade('all');
    setSelectedSubject('all');
    setSelectedSource('all');
    setSelectedTopic('all');
    setSearchTerm('');
  };

  // Filtering Logic (Pure KHTN Subjects Only)
  const filteredExperiments = experiments.filter(exp => {
    const isNobook = exp.source === 'nobook-chem-lab';
    const matchSource =
      selectedSource === 'all' ||
      (selectedSource === 'nobook' && isNobook) ||
      (selectedSource === 'legacy3d' && !isNobook);

    const matchGrade =
      selectedGrade === 'all' ||
      (selectedGrade === 'sandbox'
        ? Boolean(exp.isSandbox || Number(exp.grade) === 0)
        : String(exp.grade) === String(selectedGrade));

    const isKHTNFilter = selectedSubject === 'KHTN' || selectedSubject === 'Khoa học tự nhiên';

    const matchSubject =
      selectedSubject === 'all' ||
      exp.subject === selectedSubject ||
      (isKHTNFilter &&
        (exp.subjectCategory === 'KHTN' ||
          exp.subject === 'Khoa học tự nhiên' ||
          Number(exp.grade) <= 9));

    const matchTopic =
      selectedTopic === 'all' ||
      (isNobook && exp.topic === selectedTopic);

    const normSearch = normalizeSearchText(searchTerm).trim();
    const matchSearch =
      !normSearch ||
      normalizeSearchText(exp.title).includes(normSearch) ||
      normalizeSearchText(exp.shortTitle).includes(normSearch) ||
      normalizeSearchText(exp.explanation).includes(normSearch) ||
      normalizeSearchText(exp.objective).includes(normSearch) ||
      normalizeSearchText(exp.chapter).includes(normSearch) ||
      normalizeSearchText(exp.lesson).includes(normSearch) ||
      normalizeSearchText(exp.topicLabel).includes(normSearch) ||
      (Array.isArray(exp.equations) &&
        exp.equations.some(eq => normalizeSearchText(eq).includes(normSearch))) ||
      (Array.isArray(exp.equipment) &&
        exp.equipment.some(item => normalizeSearchText(item).includes(normSearch))) ||
      (Array.isArray(exp.reagents) &&
        exp.reagents.some(r => normalizeSearchText(r).includes(normSearch)));

    return matchSource && matchGrade && matchSubject && matchTopic && matchSearch;
  });

  const getSubjectBadgeColor = (subject) => {
    if (subject === 'Hóa học') return { bg: 'rgba(239, 68, 68, 0.12)', color: '#dc2626', border: 'rgba(239, 68, 68, 0.3)' };
    if (subject === 'Vật lí' || subject === 'Vật lý') return { bg: 'rgba(2, 132, 199, 0.12)', color: '#0284c7', border: 'rgba(2, 132, 199, 0.3)' };
    if (subject === 'Sinh học') return { bg: 'rgba(16, 185, 129, 0.12)', color: '#059669', border: 'rgba(16, 185, 129, 0.3)' };
    return { bg: 'rgba(13, 148, 136, 0.12)', color: '#0d9488', border: 'rgba(13, 148, 136, 0.3)' };
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto', color: '#0f172a' }}>
      
      {/* Top Banner Header */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 253, 244, 0.95) 50%, rgba(224, 242, 254, 0.95) 100%)',
        borderRadius: '24px',
        padding: '28px 32px',
        border: '1.5px solid rgba(13, 148, 136, 0.35)',
        boxShadow: '0 8px 32px rgba(15, 23, 42, 0.06)',
        marginBottom: '28px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              {onClose && (
                <button
                  onClick={onClose}
                  style={{
                    background: '#0f172a',
                    color: '#ffffff',
                    border: '1.5px solid rgba(255,255,255,0.25)',
                    borderRadius: '12px',
                    padding: '8px 16px',
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                  }}
                  title="Quay lại Kho Game"
                >
                  <ArrowLeft size={16} /> Quay lại
                </button>
              )}
              <div style={{
                background: 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)',
                width: '46px',
                height: '46px',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 18px rgba(13, 148, 136, 0.35)'
              }}>
                <FlaskConical size={26} color="#ffffff" />
              </div>
              <h1 style={{
                fontSize: '1.65rem',
                fontWeight: 900,
                color: '#0f172a',
                margin: 0
              }}>
                Mô phỏng thí nghiệm KHTN
              </h1>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#334155', margin: 0, fontWeight: 600, maxWidth: '720px' }}>
              Kho {experiments.length} thí nghiệm thực hành &amp; biểu diễn chuẩn SGK GDPT 2018: {nobookCount} bài Hóa học / KHTN 2.5D (120 hóa chất, 560 câu hỏi trắc nghiệm) và {legacyCount} mô phỏng 3D đa môn.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() =>
                handleLaunchExperiment({
                  id: 'nobook_chemlab_catalog',
                  title: 'ChemLab Studio 2.5D — Thư Viện 112 Thí Nghiệm Hóa Học & KHTN',
                  openFullCatalog: true,
                })
              }
              style={{
                background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
                color: '#ffffff',
                border: '1.5px solid rgba(254, 240, 138, 0.75)',
                borderRadius: '14px',
                padding: '13px 22px',
                fontWeight: 900,
                fontSize: '0.92rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 6px 20px rgba(234, 88, 12, 0.35)'
              }}
            >
              <FlaskConical size={19} color="#fef08a" /> Mở Kho ChemLab 2.5D ({nobookCount} TN)
            </button>

            <button 
              onClick={() => handleLaunchExperiment({
                id: 'exp_chem_sandbox_00',
                title: '🧪 Phòng Thí Nghiệm Mở (Sandbox Nguyên Tố & Hóa Chất Tự Chọn)',
                subject: 'Hóa học',
                subjectCategory: 'KHTN',
                grade: 9,
                chapter: 'Mô Phỏng Tự Do - GDPT 2018 (Open Element Sandbox Lab)',
                objective: 'Tự do thêm nguyên tố kim loại (Na, K, Fe, Cu, Zn, Mg, Al), rót nước H2O, thêm dung dịch acid/base, đun nóng và tự động xuất hiện Phương trình Hóa học cân bằng.',
                equipment: [
                  'Cốc thủy tinh chia độ 250ml',
                  'Đèn cồn đun nóng',
                  'Khay Nguyên Tố Kim Loại (Na, K, Fe, Cu, Zn, Mg, Al)',
                  'Khay Dung Dịch (H2O, HCl, H2SO4, NaOH, CuSO4, AgNO3)',
                  'Chất chỉ thị (Phenolphthalein, Quỳ tím)',
                  'Cảm biến nhiệt độ & pHProbe real-time'
                ],
                steps: [
                  '1. Chọn nguyên tố hoặc chất hóa học từ khay reagent thả vào cốc nghiệm.',
                  '2. Bấm "💧 Rót Nước H2O" hoặc thêm dung dịch thích hợp.',
                  '3. Bật ngọn lửa Đèn Cồn để đun nóng chất phản ứng.',
                  '4. Quan sát hiện tượng biến đổi, sủi bọt, đổi màu và đọc Phương Trình Hóa Học tự động hiển thị!'
                ],
                phenomenon: 'Xuất hiện bọt khí effervescence, kết tủa keo màu, hiện tượng đổi màu chỉ thị, sự thay đổi nhiệt độ & pH real-time.',
                explanation: 'Hệ thống tự động nhận diện các chất tham gia phản ứng trong cốc và truy xuất PTHH cân bằng chuẩn mực kèm log hiện tượng khoa học.',
                interactiveType: 'chemistry_sandbox'
              })}
              style={{
                background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '12px',
                padding: '12px 20px',
                fontWeight: 900,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 18px rgba(2, 132, 199, 0.35)'
              }}
            >
              <Sparkles size={18} color="#ffffff" /> 🧪 Phòng Thí Nghiệm Mở (Sandbox Nguyên Tố)
            </button>

            <button 
              onClick={() => setIsCreateModalOpen(true)}
              style={{
                background: 'linear-gradient(135deg, #0d9488 0%, #059669 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '12px',
                padding: '12px 20px',
                fontWeight: 800,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 16px rgba(13, 148, 136, 0.35)'
              }}
            >
              <Plus size={18} /> Thêm Thí Nghiệm Mới
            </button>
          </div>
        </div>
      </div>

      {/* FLAGSHIP #1 HERO SHOWCASE: Kho ChemLab 2.5D (112 Thí Nghiệm) */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0b192e 0%, #0f3d73 52%, #0d7a7b 100%)',
          borderRadius: '24px',
          padding: '28px 32px',
          border: '2px solid rgba(56, 189, 248, 0.72)',
          boxShadow: '0 14px 36px rgba(11, 25, 46, 0.24)',
          marginBottom: '20px',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '22px' }}>
          <div style={{ flex: '1 1 420px', minWidth: '280px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <span
                style={{
                  background: '#f59e0b',
                  color: '#0f172a',
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  padding: '4px 10px',
                  borderRadius: '999px',
                  letterSpacing: '0.4px',
                  textTransform: 'uppercase',
                }}
              >
                ★ KHO CHÍNH NỔI BẬT
              </span>
              <span
                style={{
                  background: 'rgba(56, 189, 248, 0.18)',
                  color: '#bae6fd',
                  border: '1px solid rgba(125, 211, 252, 0.45)',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  padding: '3px 10px',
                  borderRadius: '999px',
                }}
              >
                KNTT · GDPT 2018 · Toàn màn hình
              </span>
            </div>

            <h2 style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.8rem)', fontWeight: 900, color: '#ffffff', margin: '0 0 8px 0', lineHeight: 1.25 }}>
              Kho Thí Nghiệm Hóa Học &amp; KHTN 2.5D — ChemLab Studio
            </h2>
            <p style={{ fontSize: '0.92rem', color: '#e2e8f0', margin: '0 0 14px 0', lineHeight: 1.5, maxWidth: '720px', fontWeight: 500 }}>
              Thao tác trực tiếp trên bàn thí nghiệm 2.5D sinh động: kéo thả dụng cụ &amp; hóa chất, đun đèn cồn, đo pH, xem sổ thí nghiệm kèm PTHH, nhật ký quan sát và làm bài trắc nghiệm ngay sau khi thực hành.
            </p>

            {/* 4 Key Stats Row */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {[
                { num: `${nobookCount}`, lbl: 'Bài thí nghiệm' },
                { num: '120', lbl: 'Hóa chất thực tế' },
                { num: '560', lbl: 'Câu trắc nghiệm' },
                { num: '2', lbl: 'Lab chuyên sâu' },
              ].map((stat) => (
                <div
                  key={stat.lbl}
                  style={{
                    background: 'rgba(15, 23, 42, 0.42)',
                    border: '1px solid rgba(148, 197, 244, 0.3)',
                    borderRadius: '12px',
                    padding: '8px 14px',
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '6px',
                  }}
                >
                  <span style={{ fontSize: '1.08rem', fontWeight: 900, color: '#fde047' }}>{stat.num}</span>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#e2e8f0' }}>{stat.lbl}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'stretch', minWidth: '240px' }}>
            <button
              onClick={() =>
                handleLaunchExperiment({
                  id: 'nobook_chemlab_catalog',
                  title: 'ChemLab Studio 2.5D — Thư Viện 112 Thí Nghiệm Hóa Học & KHTN',
                  openFullCatalog: true,
                })
              }
              style={{
                background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
                color: '#ffffff',
                border: '2px solid rgba(254, 240, 138, 0.85)',
                borderRadius: '16px',
                padding: '16px 28px',
                fontWeight: 900,
                fontSize: '1.02rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                boxShadow: '0 8px 24px rgba(234, 88, 12, 0.45)',
                whiteSpace: 'nowrap',
              }}
            >
              <Play size={20} fill="#ffffff" /> Mở Kho ChemLab 2.5D ({nobookCount} TN)
            </button>

            <button
              onClick={() =>
                handleLaunchExperiment({
                  id: 'nobook_sandbox',
                  nobookId: 'sandbox',
                  isSandbox: true,
                  title: 'Phòng Thí Nghiệm Tự Do — ChemLab Sandbox 2.5D',
                  source: 'nobook-chem-lab',
                  interactiveType: 'nobook_chem_lab',
                })
              }
              style={{
                background: 'rgba(255, 255, 255, 0.12)',
                color: '#ffffff',
                border: '1.5px solid rgba(186, 230, 253, 0.5)',
                borderRadius: '12px',
                padding: '10px 18px',
                fontWeight: 800,
                fontSize: '0.86rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '7px',
                whiteSpace: 'nowrap',
              }}
            >
              <Sparkles size={16} color="#7dd3fc" /> Vào Sandbox Tự Do 2.5D
            </button>
          </div>
        </div>

        {/* Quick Grade Launch Chips */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '8px',
            paddingTop: '14px',
            borderTop: '1px solid rgba(186, 230, 253, 0.22)',
          }}
        >
          <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#bae6fd', marginRight: '4px' }}>
            Mở nhanh theo khối:
          </span>
          {[
            { grade: '8', label: 'KHTN 8 (20)' },
            { grade: '9', label: 'KHTN 9 (16)' },
            { grade: '10', label: 'Hóa 10 (15)' },
            { grade: '11', label: 'Hóa 11 (31)' },
            { grade: '12', label: 'Hóa 12 (29)' },
          ].map((item) => (
            <button
              key={item.grade}
              onClick={() => {
                setSelectedGrade(item.grade);
                setSelectedSource('nobook');
                handleLaunchExperiment({
                  id: `nobook_catalog_${item.grade}`,
                  title: `ChemLab Studio 2.5D — ${item.label}`,
                  openFullCatalog: true,
                  initialGrade: GRADE_TO_NOBOOK_KEY[item.grade] || 'all',
                });
              }}
              style={{
                background: 'rgba(15, 23, 42, 0.45)',
                color: '#f8fafc',
                border: '1px solid rgba(125, 211, 252, 0.42)',
                borderRadius: '999px',
                padding: '6px 14px',
                fontSize: '0.8rem',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Secondary Compact Card: Fe₂O₃ 3D Interactive Experiment */}
      <div style={{
        background: 'linear-gradient(135deg, #f8fafc 0%, #f0fdfa 100%)',
        borderRadius: '18px',
        padding: '16px 22px',
        border: '1.5px solid rgba(13, 148, 136, 0.3)',
        boxShadow: '0 4px 16px rgba(15, 23, 42, 0.05)',
        marginBottom: '24px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '14px'
      }}>
        <div style={{ flex: 1, minWidth: '280px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ background: '#0d9488', color: '#fff', fontSize: '0.68rem', fontWeight: 900, padding: '2px 8px', borderRadius: '6px', textTransform: 'uppercase' }}>
              3D TƯƠNG TÁC
            </span>
            <span style={{ color: '#0f766e', fontSize: '0.78rem', fontWeight: 800 }}>
              Bảng Tương Tác Cảm Ứng
            </span>
          </div>
          <h2 style={{ fontSize: '1.06rem', fontWeight: 900, color: '#0f172a', margin: '0 0 3px 0' }}>
            🧪 Thí Nghiệm 3D: Khử Sắt(III) Oxit (Fe₂O₃) Bằng Khí CO
          </h2>
          <p style={{ fontSize: '0.82rem', color: '#475569', margin: 0, lineHeight: 1.4, fontWeight: 500 }}>
            Thìa Spatula đong bột, quẹt diêm đốt đèn cồn, điều chỉnh giá nâng lò xo, bình khí CO, kính hiển vi phân tử &amp; bảng thông số real-time.
          </p>
        </div>

        <button 
          onClick={() => handleLaunchExperiment({
            id: 'exp_chem9_fe2o3_co',
            title: '🔥 Thí Nghiệm 3D: Khử Sắt(III) Oxit (Fe₂O₃) Bằng Khí Carbon Monoxide (CO)',
            subject: 'Hóa học',
            subjectCategory: 'KHTN',
            grade: 9,
            chapter: 'Chương 2: Kim loại - Tính chất hóa học & Điều chế kim loại (GDPT 2018)',
            objective: 'Thao tác trên bảng tương tác: Đong bột Fe₂O₃ bằng thìa, quẹt diêm đốt đèn cồn, điều chỉnh giá nâng, dẫn khí CO khử Fe₂O₃ ở nhiệt độ cao, quan sát bột chuyển đỏ nâu sang xám đen Fe, khí CO₂ thoát ra làm đục nước vôi trong Ca(OH)₂, xem kính hiển vi phân tử & chỉ số real-time.',
            equipment: [
              'Ống thủy tinh chịu nhiệt nằm ngang & Khay giá kẹp kiềm sắt',
              'Đèn cồn & Hộp diêm quẹt lửa trực quan',
              'Giá nâng lò xo (Scissor Jack Lift) nâng hạ chiều cao',
              'Thìa đong hóa chất spatula kèm slider khối lượng',
              'Bột Fe₂O₃ (đỏ nâu), Bình khí CO kèm van xả',
              'Ống nghiệm chứa nước vôi trong Ca(OH)₂ & Nút cao su dẫn khí',
              'Kính hiển vi phân tử (Microscope View) & Bảng thông số AoS, Temp, Vol'
            ],
            steps: [
              '1. Dùng thìa Spatula đong 15g bột Fe₂O₃ cho vào ống thủy tinh nằm ngang.',
              '2. Quẹt diêm trên hộp diêm rồi đưa lại gần bấc đèn cồn để thắp lửa.',
              '3. Điều chỉnh giá nâng Scissor Jack nâng đèn cồn sát ống nghiệm.',
              '4. Mở van bình khí CO để dòng khí CO chạy qua ống nghiệm.',
              '5. Bật bảng thông số (Temperature, Volume, AoS, Equation, Microscope) trên bảng tương tác để theo dõi phản ứng nhiệt độ tăng tới 600°C, Fe₂O₃ hóa xám đen và nước vôi trong vẩn đục.'
            ],
            phenomenon: 'Bột Fe₂O₃ đỏ nâu chuyển dần thành bột sắt Fe màu xám đen bóng. Khí CO₂ sinh ra đi qua ống dẫn khí làm dung dịch Ca(OH)₂ trong suốt chuyển thành kết tủa đục trắng CaCO₃.',
            explanation: 'Khí CO có tính khử mạnh ở nhiệt độ cao (>500°C), chiếm oxy của Fe₂O₃ tạo ra kim loại Fe và khí CO₂. Khí CO₂ tác dụng với Ca(OH)₂ tạo kết tủa CaCO₃ không tan.',
            interactiveType: 'chem9_fe2o3_co'
          })}
          style={{
            background: '#0f766e',
            color: '#ffffff',
            border: 'none',
            borderRadius: '12px',
            padding: '10px 18px',
            fontWeight: 800,
            fontSize: '0.86rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 4px 12px rgba(15, 118, 110, 0.25)',
            whiteSpace: 'nowrap'
          }}
        >
          <Play size={16} fill="#ffffff" /> Mở thí nghiệm 3D
        </button>
      </div>

      {/* Filter and Search Control Bar */}
      <div style={{
        background: '#ffffff',
        borderRadius: '18px',
        padding: '16px 20px',
        border: '1.5px solid rgba(13, 148, 136, 0.25)',
        marginBottom: '18px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Left Filter Dropdowns */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            {/* Source Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 800 }}>Bộ TN:</span>
              <select
                value={selectedSource}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedSource(val);
                  if (val === 'legacy3d') setSelectedTopic('all');
                }}
                style={{
                  background: '#ffffff',
                  color: '#0f172a',
                  border: '1.5px solid #0284c7',
                  borderRadius: '10px',
                  padding: '8px 12px',
                  fontSize: '0.83rem',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                <option value="all">Tất cả ({experiments.length})</option>
                <option value="nobook">ChemLab 2.5D ({nobookCount})</option>
                <option value="legacy3d">Mô phỏng 3D gốc ({legacyCount})</option>
              </select>
            </div>

            {/* Grade Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 800 }}>Khối:</span>
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                style={{
                  background: '#ffffff',
                  color: '#0f172a',
                  border: '1.5px solid #0d9488',
                  borderRadius: '10px',
                  padding: '8px 12px',
                  fontSize: '0.83rem',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                <option value="all">Tất cả lớp (6–12)</option>
                <option value="6">Khối 6 (KHTN)</option>
                <option value="7">Khối 7 (KHTN)</option>
                <option value="8">Khối 8 (KHTN)</option>
                <option value="9">Khối 9 (KHTN)</option>
                <option value="10">Khối 10</option>
                <option value="11">Khối 11</option>
                <option value="12">Khối 12</option>
                <option value="sandbox">Sandbox tự do</option>
              </select>
            </div>

            {/* Subject Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 800 }}>Môn:</span>
              <select
                value={selectedSubject}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedSubject(val);
                  if (val === 'Vật lí' || val === 'Sinh học') setSelectedTopic('all');
                }}
                style={{
                  background: '#ffffff',
                  color: '#0f172a',
                  border: '1.5px solid #0d9488',
                  borderRadius: '10px',
                  padding: '8px 12px',
                  fontSize: '0.83rem',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                <option value="all">Tất cả phân môn</option>
                <option value="Khoa học tự nhiên">KHTN (Lớp 6–9)</option>
                <option value="Hóa học">Hóa học</option>
                <option value="Vật lí">Vật lí</option>
                <option value="Sinh học">Sinh học</option>
              </select>
            </div>

            {/* Chemistry Topic Selector (for ChemLab 2.5D) */}
            {selectedSource !== 'legacy3d' && selectedSubject !== 'Vật lí' && selectedSubject !== 'Sinh học' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 800 }}>Chủ đề:</span>
                <select
                  value={selectedTopic}
                  onChange={(e) => {
                    setSelectedTopic(e.target.value);
                    if (e.target.value !== 'all' && selectedSource === 'all') {
                      setSelectedSource('nobook');
                    }
                  }}
                  style={{
                    background: '#ffffff',
                    color: '#0f172a',
                    border: '1.5px solid #0d9488',
                    borderRadius: '10px',
                    padding: '8px 12px',
                    fontSize: '0.83rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  {TOPIC_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Right Search Input */}
          <div style={{ position: 'relative', minWidth: '280px', flex: '1 1 280px', maxWidth: '380px' }}>
            <Search size={18} color="#0d9488" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Tìm tên bài, PTHH, hóa chất, bài học..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                background: '#ffffff',
                border: '1.5px solid #0d9488',
                borderRadius: '10px',
                padding: searchTerm ? '8px 36px 8px 38px' : '8px 14px 8px 38px',
                color: '#0f172a',
                fontWeight: 700,
                fontSize: '0.84rem',
                boxSizing: 'border-box'
              }}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Xóa từ khóa tìm kiếm"
                style={{
                  position: 'absolute',
                  right: '8px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: '#e2e8f0',
                  border: 'none',
                  borderRadius: '50%',
                  width: '22px',
                  height: '22px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#334155',
                  padding: 0
                }}
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Summary Count & Quick Reset */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', paddingTop: '8px', borderTop: '1px solid #f1f5f9' }}>
          <span style={{ fontSize: '0.82rem', color: '#475569', fontWeight: 700 }}>
            Hiển thị <strong style={{ color: '#0f172a' }}>{filteredExperiments.length}</strong> / {experiments.length} bài thí nghiệm
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              style={{
                background: '#f1f5f9',
                color: '#0f172a',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                padding: '4px 10px',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <X size={13} /> Xóa bộ lọc
            </button>
          )}
        </div>
      </div>

      {/* Experiments Grid Display */}
      {filteredExperiments.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#ffffff', borderRadius: '20px', border: '1.5px dashed #cbd5e1' }}>
          <FlaskConical size={48} color="#0d9488" style={{ marginBottom: '12px' }} />
          <h3 style={{ fontSize: '1.1rem', color: '#0f172a', fontWeight: 800 }}>Không tìm thấy bài thí nghiệm nào phù hợp</h3>
          <p style={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600 }}>Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm của bạn.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
          gap: '22px'
        }}>
          {filteredExperiments.map(exp => {
            const badge = getSubjectBadgeColor(exp.subject);
            const isNobook = exp.source === 'nobook-chem-lab';
            const isSpecialized = isNobook && Boolean(exp.embeddedUrl);
            return (
              <div 
                key={exp.id}
                onClick={() => handleLaunchExperiment(exp)}
                style={{
                  background: '#ffffff',
                  borderRadius: '18px',
                  border: isSpecialized
                    ? '1.5px solid rgba(245, 158, 11, 0.55)'
                    : isNobook
                      ? '1.5px solid rgba(2, 132, 199, 0.3)'
                      : '1.5px solid rgba(13, 148, 136, 0.25)',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
                  position: 'relative',
                  boxShadow: '0 6px 20px rgba(15, 23, 42, 0.05)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = isNobook ? 'rgba(2, 132, 199, 0.7)' : 'rgba(13, 148, 136, 0.6)';
                  e.currentTarget.style.boxShadow = isNobook ? '0 12px 28px rgba(2, 132, 199, 0.16)' : '0 12px 28px rgba(13, 148, 136, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = isSpecialized
                    ? 'rgba(245, 158, 11, 0.55)'
                    : isNobook
                      ? 'rgba(2, 132, 199, 0.3)'
                      : 'rgba(13, 148, 136, 0.25)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(15, 23, 42, 0.05)';
                }}
              >
                {/* Header Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <span style={{ background: badge.bg, color: badge.color, border: `1px solid ${badge.border}`, padding: '3px 9px', borderRadius: '8px', fontSize: '0.73rem', fontWeight: 800 }}>
                      {exp.subject}
                    </span>
                    <span style={{ background: 'rgba(2, 132, 199, 0.12)', color: '#0284c7', border: '1px solid rgba(2, 132, 199, 0.3)', padding: '3px 9px', borderRadius: '8px', fontSize: '0.73rem', fontWeight: 800 }}>
                      {exp.isSandbox || Number(exp.grade) === 0 ? 'Tự do' : `Khối ${exp.grade}`}
                    </span>
                    {isSpecialized ? (
                      <span style={{ background: 'rgba(245, 158, 11, 0.14)', color: '#b45309', border: '1px solid rgba(245, 158, 11, 0.45)', padding: '3px 8px', borderRadius: '8px', fontSize: '0.7rem', fontWeight: 900 }}>
                        LAB CHUYÊN SÂU
                      </span>
                    ) : isNobook ? (
                      <span style={{ background: 'rgba(15, 23, 42, 0.08)', color: '#0f172a', border: '1px solid rgba(15, 23, 42, 0.18)', padding: '3px 8px', borderRadius: '8px', fontSize: '0.7rem', fontWeight: 800 }}>
                        ChemLab 2.5D
                      </span>
                    ) : null}
                  </div>

                  {/* Delete button for custom ones */}
                  {exp.isCustomized && (
                    <button 
                      onClick={(e) => handleDelete(exp.id, exp.title, e)}
                      title="Xóa bài thí nghiệm này"
                      style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                {/* Title & Chapter */}
                <div>
                  <h3 style={{ fontSize: '1.02rem', fontWeight: 900, color: '#0f172a', margin: '0 0 5px 0', lineHeight: 1.35 }}>
                    {exp.title}
                  </h3>
                  <div style={{ fontSize: '0.77rem', color: '#475569', fontWeight: 600 }}>
                    {exp.chapter}
                  </div>
                </div>

                {/* Objective */}
                <p style={{ fontSize: '0.82rem', color: '#334155', margin: 0, lineHeight: 1.45, flex: 1, fontWeight: 500 }}>
                  {exp.objective}
                </p>

                {/* Equation preview snippet for ChemLab experiments */}
                {isNobook && Array.isArray(exp.equations) && exp.equations.length > 0 && (
                  <div
                    style={{
                      background: '#f0f9ff',
                      border: '1px solid #bae6fd',
                      borderRadius: '10px',
                      padding: '6px 10px',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      color: '#0369a1',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                    title={exp.equations.join(' | ')}
                  >
                    {exp.equations[0]}
                  </div>
                )}

                {/* Footer Action */}
                <div style={{
                  paddingTop: '12px',
                  borderTop: '1px solid #f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px'
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span style={{ fontSize: '0.77rem', color: '#0d9488', fontWeight: 800 }}>
                      {exp.equipment?.length || 0} Dụng cụ &amp; Hóa chất
                    </span>
                    {exp.quizCount > 0 && (
                      <span style={{ fontSize: '0.71rem', color: '#64748b', fontWeight: 700 }}>
                        Kèm {exp.quizCount} câu trắc nghiệm
                      </span>
                    )}
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLaunchExperiment(exp);
                    }}
                    style={{
                      background: isNobook
                        ? 'linear-gradient(135deg, #0284c7 0%, #0d9488 100%)'
                        : 'linear-gradient(135deg, #0d9488 0%, #059669 100%)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '8px 14px',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    <Play size={14} fill="#ffffff" /> {isNobook ? 'Thực Hành 2.5D' : 'Trình Chiếu TN'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Active Experiment Interactive Canvas Modal (Legacy 3D simulations) */}
      {activeExperiment && (
        <InteractiveExperimentCanvas 
          experiment={activeExperiment}
          onClose={handleCloseActiveExperiment}
        />
      )}

      {/* Active ChemLab Studio 2.5D Modal (nobook-chem-lab) */}
      {activeNobookExp && (
        <NobookChemLabModal
          experiment={activeNobookExp}
          initialFilter={{
            grade: GRADE_TO_NOBOOK_KEY[selectedGrade] || 'all',
            topic: selectedTopic || 'all',
          }}
          onClose={handleCloseNobookLab}
        />
      )}

      {/* Create Custom Experiment Modal */}
      {isCreateModalOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(6px)', zIndex: 1050,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
          <div style={{
            background: '#0f172a', borderRadius: '20px', border: '1px solid rgba(13, 148, 136, 0.4)',
            maxWidth: '650px', width: '100%', maxHeight: '90vh', overflowY: 'auto', padding: '24px', color: '#fff'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#2dd4bf', margin: 0 }}>
                Thêm Bài Thí Nghiệm Mới
              </h3>
              <button onClick={() => setIsCreateModalOpen(false)} style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Tên Bài Thí Nghiệm:</label>
                <input 
                  type="text" required placeholder="Ví dụ: Thí nghiệm điều chế khí Oxygen"
                  value={newExp.title} onChange={e => setNewExp({...newExp, title: e.target.value})}
                  style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px 12px', color: '#fff', fontSize: '0.85rem' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Phân Môn:</label>
                  <select 
                    value={newExp.subject} onChange={e => setNewExp({...newExp, subject: e.target.value})}
                    style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px 12px', color: '#fff', fontSize: '0.85rem' }}
                  >
                    <option value="Hóa học">Hóa học</option>
                    <option value="Vật lí">Vật lí</option>
                    <option value="Sinh học">Sinh học</option>
                    <option value="Khoa học tự nhiên">Khoa học tự nhiên</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Khối Lớp:</label>
                  <select 
                    value={newExp.grade} onChange={e => setNewExp({...newExp, grade: e.target.value})}
                    style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px 12px', color: '#fff', fontSize: '0.85rem' }}
                  >
                    {[6,7,8,9,10,11,12].map(g => <option key={g} value={g}>Khối {g}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Chương / Bài trong SGK:</label>
                <input 
                  type="text" placeholder="Ví dụ: Chương 2: Phản ứng Oxi hóa - Khử"
                  value={newExp.chapter} onChange={e => setNewExp({...newExp, chapter: e.target.value})}
                  style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px 12px', color: '#fff', fontSize: '0.85rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Mục Đích Thí Nghiệm:</label>
                <textarea 
                  rows={2} placeholder="Mô tả mục đích..."
                  value={newExp.objective} onChange={e => setNewExp({...newExp, objective: e.target.value})}
                  style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px 12px', color: '#fff', fontSize: '0.85rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Dụng Cụ & Hóa Chất (phân cách bằng dấu phẩy):</label>
                <input 
                  type="text" placeholder="Ống nghiệm, Đèn cồn, KMnO4, Que đốm"
                  value={newExp.equipment} onChange={e => setNewExp({...newExp, equipment: e.target.value})}
                  style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px 12px', color: '#fff', fontSize: '0.85rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Hiện Tượng Quan Sát & Giải Thích:</label>
                <textarea 
                  rows={2} placeholder="Hiện tượng quan sát được và phương trình hóa học/định luật..."
                  value={newExp.explanation} onChange={e => setNewExp({...newExp, explanation: e.target.value})}
                  style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px 12px', color: '#fff', fontSize: '0.85rem' }}
                />
              </div>

              <div style={{ display: 'flex', justifySelf: 'flex-end', gap: '12px', marginTop: '10px' }}>
                <button type="button" onClick={() => setIsCreateModalOpen(false)} style={{ background: '#334155', color: '#ccc', border: 'none', borderRadius: '8px', padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}>
                  Hủy
                </button>
                <button type="submit" style={{ background: 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 20px', fontWeight: 800, cursor: 'pointer' }}>
                  Lưu Thí Nghiệm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
