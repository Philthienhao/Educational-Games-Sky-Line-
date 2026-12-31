/**
 * Extracts structured catalog, chemical, and quiz JSON datasets from
 * public/nobook-chem-lab/js/data/*.js into src/data/ for React integration.
 *
 * Run: node scripts/sync_nobook_catalog.cjs
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'public', 'nobook-chem-lab', 'js', 'data');
const OUT_DIR = path.join(ROOT, 'src', 'data');

const LOAD_ORDER = [
  'chemicals.js',
  'exp_khtn8.js',
  'exp_khtn9.js',
  'exp_hoa10.js',
  'exp_hoa11.js',
  'exp_hoa12.js',
  'experiments.js',
  'quizzes.js',
];

const sandbox = {
  console,
  window: null,
  document: {},
  navigator: {},
};
sandbox.window = sandbox;
sandbox.global = sandbox;

vm.createContext(sandbox);

for (const file of LOAD_ORDER) {
  const fullPath = path.join(DATA_DIR, file);
  const code = fs.readFileSync(fullPath, 'utf8');
  vm.runInContext(code, sandbox, { filename: file });
}

const NS = sandbox.NobookLab;
if (!NS || !Array.isArray(NS.EXPERIMENTS)) {
  throw new Error('Failed to load NobookLab.EXPERIMENTS');
}

const GRADE_TO_NUM = {
  khtn8: 8,
  khtn9: 9,
  hoa10: 10,
  hoa11: 11,
  hoa12: 12,
  all: 0,
};

const GRADE_LABEL = {
  khtn8: 'KHTN 8 (KNTT - GDPT 2018)',
  khtn9: 'KHTN 9 (KNTT - GDPT 2018)',
  hoa10: 'Hóa học 10 (KNTT - GDPT 2018)',
  hoa11: 'Hóa học 11 (KNTT - GDPT 2018)',
  hoa12: 'Hóa học 12 (KNTT - GDPT 2018)',
  all: 'Phòng thí nghiệm tự do (Sandbox 2.5D)',
};

const TOOL_LABELS = {
  spirit_lamp: 'Đèn cồn',
  matchbox: 'Hộp diêm',
  iron_stand: 'Giá sắt kẹp ống nghiệm',
  delivery_tube: 'Ống dẫn khí',
  test_tube: 'Ống nghiệm',
  test_tube_rack: 'Giá ống nghiệm',
  spatula: 'Thìa lấy hóa chất',
  glowing_splint: 'Que đóm',
  o2_jar: 'Bình thu khí',
  gas_jar: 'Bình thu khí',
  iron_wire: 'Dây sắt xoắn',
  electrolysis: 'Bộ điện phân nước',
  ph_meter: 'Bút đo pH điện tử',
  beaker: 'Cốc thủy tinh',
  wash_bottle: 'Bình tia nước cất',
  filter_paper: 'Giấy lọc',
  tripod: 'Kiềng sắt & lưới tản nhiệt',
  thermometer: 'Nhiệt kế',
  burette: 'Buret chuẩn độ',
  erlenmeyer: 'Bình tam giác',
  pipette: 'Ống hút nhỏ giọt',
  dropper: 'Ống nhỏ giọt',
  forceps: 'Panh gắp',
  magnet: 'Nam châm',
  glass_rod: 'Đũa thủy tinh',
  funnel: 'Phễu lọc',
  watch_glass: 'Mặt kính đồng hồ',
  litmus_paper: 'Giấy quỳ tím',
  balance: 'Cân điện tử',
  alcohol_lamp: 'Đèn cồn',
  water_bath: 'Chậu nước / Bể ổn nhiệt',
  conical_flask: 'Bình tam giác',
  round_flask: 'Bình cầu',
  separatory_funnel: 'Phễu chiết',
  condenser: 'Ống sinh hàn',
  battery: 'Nguồn điện DC',
  ammeter: 'Ampe kế',
  voltmeter: 'Vôn kế',
  stopwatch: 'Đồng hồ bấm giờ',
  mortar: 'Cối chày sứ',
  crucible: 'Chén sứ',
  evaporating_dish: 'Bát sứ bay hơi',
  tongs: 'Kẹp gỗ / Kẹp sắt',
  syringe: 'Ống tiêm khí',
  lamp: 'Đèn chiếu / Đèn UV',
};

const TOPIC_LABEL = {
  gas: 'Chất khí & Phi kim',
  metal: 'Kim loại & Dãy hoạt động',
  acid_base: 'Acid – Base – Muối – Phức chất',
  kinetics: 'Tốc độ – Cân bằng – Nhiệt',
  organic: 'Hóa học Hữu cơ',
  electro: 'Điện phân – Pin – Ăn mòn',
  all: 'Sandbox tự do',
};

function pickVi(val) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val.vi || val.en || '';
}

function pickViArr(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val.map(pickVi).filter(Boolean);
  if (Array.isArray(val.vi)) return val.vi.filter(Boolean);
  if (Array.isArray(val.en)) return val.en.filter(Boolean);
  return [];
}

const chemicals = NS.CHEMICALS || {};
const quizzes = NS.QUIZZES || {};

const catalog = NS.EXPERIMENTS.map((e) => {
  const gradeKey = e.grade || 'all';
  const gradeNum = Object.prototype.hasOwnProperty.call(GRADE_TO_NUM, gradeKey)
    ? GRADE_TO_NUM[gradeKey]
    : 0;
  const isKhtn = gradeKey === 'khtn8' || gradeKey === 'khtn9';
  const subject = isKhtn ? 'Khoa học tự nhiên' : 'Hóa học';

  const reagentNames = (e.reagents || []).map((id) => {
    const c = chemicals[id];
    if (!c) return id;
    return c.formula ? `${c.formula} (${pickVi(c.name)})` : pickVi(c.name);
  });
  const toolNames = (e.quickTools || []).map((id) => TOOL_LABELS[id] || id.replace(/_/g, ' '));
  const equipment = [...new Set([...reagentNames, ...toolNames])];

  const lesson = pickVi(e.lesson);
  const topicLabel = TOPIC_LABEL[e.topic] || e.topic || 'Hóa học';
  const chapter = [GRADE_LABEL[gradeKey] || '', lesson, topicLabel].filter(Boolean).join(' · ');

  const quizList = Array.isArray(quizzes[e.id]) ? quizzes[e.id] : [];

  return {
    id: `nobook_${e.id}`,
    nobookId: e.id,
    source: 'nobook-chem-lab',
    title: pickVi(e.title),
    shortTitle: pickVi(e.shortTitle) || pickVi(e.title),
    badge: pickVi(e.badge),
    subject,
    subjectCategory: 'KHTN',
    grade: gradeNum,
    gradeKey,
    topic: e.topic || 'all',
    topicLabel,
    lesson,
    chapter,
    objective: pickVi(e.summary),
    equipment,
    reagents: e.reagents || [],
    quickTools: e.quickTools || [],
    steps: pickViArr(e.steps),
    equations: Array.isArray(e.equations) ? e.equations : [],
    phenomenon: pickViArr(e.phenomena).join(' '),
    explanation: pickVi(e.conclusion),
    safety: pickVi(e.safety),
    quizCount: quizList.length,
    embeddedUrl: e.embeddedUrl || null,
    isSandbox: Boolean(e.isSandbox),
    thumbType: e.thumbType || null,
    interactiveType: 'nobook_chem_lab',
  };
});

fs.mkdirSync(OUT_DIR, { recursive: true });

fs.writeFileSync(
  path.join(OUT_DIR, 'nobookChemCatalog.json'),
  JSON.stringify(catalog, null, 2),
  'utf8'
);
fs.writeFileSync(
  path.join(OUT_DIR, 'nobookChemicals.json'),
  JSON.stringify(chemicals, null, 2),
  'utf8'
);
fs.writeFileSync(
  path.join(OUT_DIR, 'nobookQuizzes.json'),
  JSON.stringify(quizzes, null, 2),
  'utf8'
);

const byGrade = {};
const byTopic = {};
let totalQuizQuestions = 0;
let embeddedCount = 0;
for (const item of catalog) {
  byGrade[item.gradeKey] = (byGrade[item.gradeKey] || 0) + 1;
  byTopic[item.topic] = (byTopic[item.topic] || 0) + 1;
  totalQuizQuestions += item.quizCount;
  if (item.embeddedUrl) embeddedCount++;
}

console.log('Synced nobook-chem-lab data to src/data/:');
console.log(`  Experiments : ${catalog.length} (embedded specialized: ${embeddedCount})`);
console.log(`  Chemicals   : ${Object.keys(chemicals).length}`);
console.log(`  Quiz sets   : ${Object.keys(quizzes).length} (${totalQuizQuestions} questions)`);
console.log('  By grade    :', byGrade);
console.log('  By topic    :', byTopic);
