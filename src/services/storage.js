import { IDBStorageService } from './idbStorage.js';
import { AvatarStorageService } from './avatarStorage.js';
import { CloudStorageService } from './cloudStorage.js';

const USERS_KEY = 'gvd_users';
const BASE_GAMES_KEY = 'gvd_base_games';
const SAVED_GAMES_KEY = 'gvd_saved_games';
const CURRENT_USER_KEY = 'gvd_current_user';
const GOOGLE_USERS_KEY = 'gvd_google_users';

// Runtime In-Memory Cache for Guaranteed Persistence even if LocalStorage is limited/blocked
let runtimeSavedGamesCache = null;

// Helper: identifies unwanted test students (both accented & unaccented)
export const isUnwantedTestStudent = (studentOrName) => {
  if (!studentOrName) return false;
  const nameStr = (typeof studentOrName === 'string' ? studentOrName : (studentOrName?.name || studentOrName?.studentName || '')).trim();
  if (!nameStr) return false;
  const raw = nameStr.toLowerCase();
  const unaccented = raw.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  return unaccented === 'tran thi b' || unaccented === 'nguyen van a' ||
         raw === 'tran thi b' || raw === 'nguyen van a' ||
         raw === 'trần thị b' || raw === 'nguyễn văn a';
};

// Initial Registered System Accounts (Built-in Seed Accounts for Cross-Device / Incognito Access)
const INITIAL_USERS = [
  {
    id: 'user_admin',
    username: 'philthienhao',
    password: '3009',
    name: 'Thầy Hảo Địa Lí',
    role: 'admin',
    subject: 'Địa Lí & Quản Trị Hệ Thống',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-01-01',
    avatar: '/assets/thayhaodiali.jpg'
  },
  {
    id: 'user_pham_tham',
    username: 'phamtham',
    password: '1234',
    name: 'Phạm Thị Thắm',
    role: 'teacher',
    subject: 'Địa Lí',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-01-20'
  },
  {
    id: 'user_thanh_thao',
    username: 'thanhthao',
    password: '300913',
    name: 'Phạm Thị Thanh Thảo',
    role: 'teacher',
    subject: 'Marketing',
    school: 'SBS House',
    createdAt: '2026-01-10'
  },
  {
    id: 'user_thanh_lai',
    username: 'thanhlai',
    password: '1234',
    name: 'Nguyễn Thị Thanh Lài',
    role: 'teacher',
    subject: 'Ngữ Văn',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-01-15'
  },
  {
    id: 'user_anna_tran',
    username: 'annatran',
    password: '1234',
    name: 'Anna Trân',
    role: 'teacher',
    subject: 'Địa Lí',
    school: 'Trường THPT',
    createdAt: '2026-09-03'
  },
  {
    id: 'user_hang_nguyen',
    username: 'hangnguyen',
    password: '123456',
    name: 'Nguyễn Thị Hằng',
    role: 'teacher',
    subject: 'Ngữ Văn',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-09-03'
  },
  {
    id: 'user_nhu_hoa',
    username: 'nhuhoa',
    password: '123456',
    name: 'Lê Như Hoa',
    role: 'teacher',
    subject: 'Sinh học',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-09-03'
  },
  {
    id: 'user_thao_duyen',
    username: 'thaoduyen',
    password: '123456',
    name: 'Đinh Lê Thảo Duyên',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-09-03'
  },
  {
    id: 'user_quoc_hoang',
    username: 'quochoang',
    password: '123456',
    name: 'Văn Quốc Hoàng',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-09-03'
  },
  {
    id: 'user_thi_van',
    username: 'thivan',
    password: '123456',
    name: 'Nguyễn Thị Vân',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-09-03'
  },
  {
    id: 'user_mai_giang',
    username: 'maigiang',
    password: '123456',
    name: 'Nguyễn Thị Mai Giang',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-09-03'
  },
  {
    id: 'user_thao_nguyen',
    username: 'thaonguyen',
    password: '12345',
    name: 'Huỳnh Thảo Nguyên',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-09-04'
  },
  {
    id: 'user_ni_na',
    username: 'nina',
    password: '123456',
    name: 'Ni Na',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-09-04'
  },
  {
    id: 'user_tri_toan',
    username: 'tritoan',
    password: '123456',
    name: 'Hoàng Trí Toàn',
    role: 'teacher',
    subject: 'Toán',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-09-15'
  },
  {
    id: 'user_tieu_ngoc',
    username: 'tieungoc',
    password: '123456',
    name: 'Huỳnh Tiểu Ngọc',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-09-16'
  },
  {
    id: 'user_tran_vi_hung',
    username: 'vihung',
    password: '123456',
    name: 'Trần Vi Hùng',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường THCS Hiệp Mỹ',
    createdAt: '2026-09-16'
  },
  {
    id: 'user_kim_oanh',
    username: 'kimoanh',
    password: '123456',
    name: 'Đặng Thị Kim Oanh',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường TH&THCS Quảng Chính',
    createdAt: '2026-09-27'
  },
  {
    id: 'user_hoang_tuan',
    username: 'hoangtuan',
    password: '123456',
    name: 'Thạch Lâm Hoàng Tuấn',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường tiểu học Ngọc Tố',
    createdAt: '2026-09-27'
  },
  {
    id: 'user_ha_giang',
    username: 'hagiang',
    password: '123456',
    name: 'Hà Giang Sa Lem',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Hệ thống giáo dục Sky-Line',
    createdAt: '2026-09-28'
  },
  {
    id: 'user_hong_yen',
    username: 'hongyen',
    password: '123456',
    name: 'Hồng Yến',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường THCS Xã Đăk Môn',
    createdAt: '2026-09-29'
  },
  {
    id: 'user_chi_chanh',
    username: 'chichanh',
    password: '123456',
    name: 'Cô Bích',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường THCS Kim Đồng',
    createdAt: '2026-10-04'
  },
  {
    id: 'user_co_quynh',
    username: 'coquynh',
    password: '123456',
    name: 'Cô Quỳnh',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường PTDTBT-THCS Co Mạ',
    createdAt: '2026-10-05'
  },
  {
    id: 'user_thanh_phat',
    username: 'thanhphat',
    password: '123456',
    name: 'Bùi Thanh Phát',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường Phan Thành Tài',
    createdAt: '2026-10-05'
  },
  {
    id: 'user_thu_huyen',
    username: 'thuhuyen',
    password: '123456',
    name: 'Đặng Thị Thu Huyền',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường Phổ thông Chất lượng cao Hùng Vương',
    createdAt: '2026-10-05'
  },
  {
    id: 'user_dieu_hien',
    username: 'dieuhien',
    password: '123456',
    name: 'Nguyễn Diệu Hiền',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường tiểu học & thcs Xuy Xá',
    createdAt: '2026-10-07'
  },
  {
    id: 'user_co_thu_hoa',
    username: 'cothuhoa',
    password: '123456',
    name: 'Cô Thu',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'THPT Hạ Hoà',
    createdAt: '2026-10-07'
  },
  {
    id: 'user_thi_hao',
    username: 'thihao',
    password: '123456',
    name: 'Trần Thị Hảo',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường Tiểu Học Tân Trường',
    createdAt: '2026-10-08'
  },
  {
    id: 'user_tuong_vy',
    username: 'tuongvy',
    password: '123456',
    name: 'Đỗ Thị Tường Vy',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường THCS Văn Thuận',
    createdAt: '2026-10-08'
  },
  {
    id: 'user_cam_le',
    username: 'camle',
    password: '123456',
    name: 'Phan Thị Cẩm Lệ',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường TH Đống Đa',
    createdAt: '2026-10-08'
  },
  {
    id: 'user_suri_nguyen',
    username: 'suringuyen',
    password: '123456',
    name: 'Nguyễn Thị Tuyết Nhung',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    createdAt: '2026-10-08'
  },
  {
    id: 'user_thu_thao',
    username: 'thuthao',
    password: '123456',
    name: 'Hạ Nguyễn Thu Thảo',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường THCS Phan Chu Trinh',
    createdAt: '2026-10-08'
  },
  {
    id: 'user_dinh_dat',
    username: 'dinhdat',
    password: '123456',
    name: 'Trương Đình Đạt',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường THCS Bạch Hà, Lương Sơn, Nghệ An',
    createdAt: '2026-10-08'
  },
  {
    id: 'user_thai_chi',
    username: 'thaichi',
    password: '123456',
    name: 'Thái Thị Chi',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Trường TH Vĩnh Thanh',
    createdAt: '2026-10-09'
  }
];

// Initial Registered Google Trial Accounts (Seeded for Cross-Device / Incognito Access)
export const INITIAL_GOOGLE_USERS = [
  {
    id: 'user_google_1791775138073_831n6',
    username: 'phamthithanhthao0103@gmail.com',
    email: 'phamthithanhthao0103@gmail.com',
    password: '',
    name: 'Phạm Thị Thanh Thảo',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    authProvider: 'google',
    accessTier: 'trial',
    status: 'trial_expired',
    trialLimit: 1,
    totalTrialsUsed: 1,
    paymentStatus: 'unpaid',
    isPaid: false,
    createdAt: '2026-10-12T03:18:58.073Z',
    updatedAt: '2026-10-12T03:19:36.464Z'
  },
  {
    id: 'user_google_coquynhanh',
    username: 'coquynhanh@gmail.com',
    email: 'coquynhanh@gmail.com',
    password: '',
    name: 'Cô Quỳnh Anh',
    role: 'teacher',
    subject: 'Giáo viên',
    school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
    authProvider: 'google',
    accessTier: 'trial',
    status: 'trial_expired',
    trialLimit: 1,
    totalTrialsUsed: 1,
    paymentStatus: 'unpaid',
    isPaid: false,
    createdAt: '2026-10-11T14:20:00.000Z',
    updatedAt: '2026-10-11T14:21:00.000Z'
  }
];

// Default Questions Palette
const SAMPLE_QUESTIONS = [
  {
    id: 'q1',
    question: 'Việt Nam nằm ở khu vực nào của Châu Á?',
    options: ['Đông Á', 'Đông Nam Á', 'Nam Á', 'Tây Nam Á'],
    correct: 'B',
    explanation: 'Việt Nam nằm ở khu vực Đông Nam Á.'
  },
  {
    id: 'q2',
    question: 'Đơn vị đo cường độ dòng điện trong hệ SI là gì?',
    options: ['Vôn (V)', 'Ampe (A)', 'Ohm (Ω)', 'Watt (W)'],
    correct: 'B',
    explanation: 'Ký hiệu là A (Ampe).'
  },
  {
    id: 'q3',
    question: 'Ai là tác giả của tác phẩm "Nam Quốc Sơn Hà"?',
    options: ['Lý Thường Kiệt', 'Trần Hưng Đạo', 'Nguyễn Trãi', 'Quang Trung'],
    correct: 'A',
    explanation: 'Được coi là bản Tuyên ngôn độc lập đầu tiên của Việt Nam.'
  },
  {
    id: 'q4',
    question: 'Hành tinh nào được gọi là Hành Tinh Đỏ?',
    options: ['Sao Kim', 'Sao Thủy', 'Sao Hỏa', 'Sao Mộc'],
    correct: 'C',
    explanation: 'Sao Hỏa có màu đỏ do chứa nhiều sắt oxit trên bề mặt.'
  },
  {
    id: 'q5',
    question: 'Số nguyên tố nhỏ nhất là số nào?',
    options: ['0', '1', '2', '3'],
    correct: 'C',
    explanation: '2 là số nguyên tố duy nhất chẵn và nhỏ nhất.'
  }
];

const CROSSWORD_SAMPLE_QUESTIONS = [
  {
    id: 'cq1',
    question: 'Việt Nam nằm ở khu vực nào của Châu Á?',
    options: ['Đông Á', 'Đông Nam Á', 'Nam Á', 'Tây Nam Á'],
    correct: 'B',
    explanation: 'Việt Nam nằm ở khu vực Đông Nam Á.'
  },
  {
    id: 'cq2',
    question: 'Đơn vị đo cường độ dòng điện trong hệ SI là gì?',
    options: ['Vôn', 'Ampe', 'Ohm', 'Watt'],
    correct: 'B',
    explanation: 'Ký hiệu là A (Ampe).'
  },
  {
    id: 'cq3',
    question: 'Ai là tác giả của bài thơ Nam Quốc Sơn Hà?',
    options: ['Lý Thường Kiệt', 'Trần Hưng Đạo', 'Nguyễn Trãi', 'Quang Trung'],
    correct: 'A',
    explanation: 'Bài thơ thần của Lý Thường Kiệt.'
  },
  {
    id: 'cq4',
    question: 'Hành tinh nào trong Hệ Mặt Trời được gọi là Hành Tinh Đỏ?',
    options: ['Sao Kim', 'Sao Thủy', 'Sao Hỏa', 'Sao Mộc'],
    correct: 'C',
    explanation: 'Sao Hỏa có bề mặt chứa nhiều sắt oxit.'
  },
  {
    id: 'cq5',
    question: 'Số nguyên tố nhỏ nhất và cũng là số chẵn duy nhất là số nào?',
    options: ['Số 0', 'Số 1', 'Số 2', 'Số 3'],
    correct: 'C',
    explanation: 'Số 2 là số nguyên tố chẵn duy nhất.'
  }
];

const FRUIT_NINJA_SAMPLE_QUESTIONS = [
  {
    id: 'fnq1',
    question: 'Tỉnh/Thành phố nào thuộc khu vực Đông Nam Bộ Việt Nam?',
    correct: 'Bình Dương',
    distractors: ['Hà Nội', 'Đà Nẵng', 'Hải Phòng', 'Lào Cai', 'Bắc Ninh', 'Lạng Sơn', 'Cà Mau', 'Cần Thơ', 'Huế']
  },
  {
    id: 'fnq2',
    question: 'Ký hiệu hóa học của nguyên tố Vàng trong bảng tuần hoàn là gì?',
    correct: 'Au',
    distractors: ['Ag', 'Fe', 'Cu', 'Pb', 'Hg', 'Zn', 'Al', 'Na', 'Ca']
  },
  {
    id: 'fnq3',
    question: 'Số nào sau đây là số nguyên tố?',
    correct: '17',
    distractors: ['4', '6', '8', '9', '12', '15', '18', '21', '25']
  },
  {
    id: 'fnq4',
    question: 'Tác giả của tác phẩm "Truyện Kiều" là ai?',
    correct: 'Nguyễn Du',
    distractors: ['Nguyễn Trãi', 'Lý Thường Kiệt', 'Trần Hưng Đạo', 'Hồ Xuân Hương', 'Chế Lan Viên', 'Tố Hữu', 'Xuân Diệu']
  },
  {
    id: 'fnq5',
    question: 'Hành tinh nào được gọi là Hành Tinh Đỏ?',
    correct: 'Sao Hỏa',
    distractors: ['Sao Kim', 'Sao Thủy', 'Sao Mộc', 'Sao Thổ', 'Sao Hải Vương', 'Trái Đất', 'Mặt Trăng']
  }
];

const HEART_2010_SAMPLE_QUESTIONS = [
  {
    id: 'h2010_1',
    question: 'Ngày Phụ nữ Việt Nam được kỷ niệm vào ngày tháng nào hàng năm?',
    options: ['8 tháng 3', '20 tháng 10', '20 tháng 11', '1 tháng 6'],
    correct: 'B'
  },
  {
    id: 'h2010_2',
    question: 'Bác Hồ đã trao tặng phụ nữ Việt Nam 8 chữ vàng truyền thống nào?',
    options: [
      'Cần cù, sáng tạo, thông minh, nhân ái',
      'Anh hùng, bất khuất, trung hậu, đảm đang',
      'Tự tin, tự trọng, trung hậu, đảm đang',
      'Đoàn kết, kiên cường, nhân ái, thủy chung'
    ],
    correct: 'B'
  },
  {
    id: 'h2010_3',
    question: 'Hội Phụ nữ phản đế Việt Nam được thành lập vào ngày 20/10 của năm nào?',
    options: ['Năm 1930', 'Năm 1945', 'Năm 1954', 'Năm 1975'],
    correct: 'A'
  },
  {
    id: 'h2010_4',
    question: 'Nữ tướng kiên cường đầu tiên của QĐND Việt Nam, gắn liền với "Đội quân tóc dài" Bến Tre là ai?',
    options: ['Võ Thị Sáu', 'Nguyễn Thị Định', 'Nguyễn Thị Minh Khai', 'Lê Thị Hồng Gấm'],
    correct: 'B'
  },
  {
    id: 'h2010_5',
    question: 'Nữ anh hùng liệt sĩ trẻ tuổi người Đất Đỏ kiên cường, gắn liền với loài hoa Lê-ki-ma là ai?',
    options: ['Chị Võ Thị Sáu', 'Chị Mười Hai', 'Chị Út Tịch', 'Bác sĩ Đặng Thùy Trâm'],
    correct: 'A'
  },
  {
    id: 'h2010_6',
    question: 'Nữ bác sĩ liệt sĩ để lại cuốn nhật ký bất hủ với câu nói: "Hãy giữ vững ngọn lửa trong tim" là ai?',
    options: ['Trần Thị Lý', 'Đặng Thùy Trâm', 'Nguyễn Thị Chiên', 'Bùi Thị Cúc'],
    correct: 'B'
  },
  {
    id: 'h2010_7',
    question: 'Hai vị nữ anh hùng đầu tiên trong lịch sử dân tộc phất cờ khởi nghĩa giành độc lập là ai?',
    options: ['Bà Triệu và Triệu Thị Trinh', 'Hai Bà Trưng (Trưng Trắc, Trưng Nhị)', 'Ngọc Hân Công Chúa', 'Bà Huyện Thanh Quan'],
    correct: 'B'
  },
  {
    id: 'h2010_8',
    question: 'Hoàn thành câu ca dao: "Công cha như núi Thái Sơn, Nghĩa mẹ như nước trong ... chảy ra"?',
    options: ['biển lớn', 'nguồn', 'sông rộng', 'khe suối'],
    correct: 'B'
  },
  {
    id: 'h2010_9',
    question: 'Phong trào thi đua cách mạng nổi tiếng của phụ nữ miền Bắc trong kháng chiến chống Mỹ là gì?',
    options: ['Ba đảm đang', 'Năm xung phong', 'Ba sẵn sàng', 'Hũ gạo kháng chiến'],
    correct: 'A'
  },
  {
    id: 'h2010_10',
    question: 'Nhà thơ Chế Lan Viên đã viết câu thơ bất hủ nào về tình mẫu tử thiêng liêng?',
    options: [
      'Con dù lớn vẫn là con của mẹ, Đi hết đời lòng mẹ vẫn theo con',
      'Mẹ ru cái lẽ ở đời, Sữa nuôi phần xác hát nuôi phần hồn',
      'Thời gian chạy qua tóc mẹ, Một màu trắng đến nôn nao',
      'Bàn tay mẹ dịu dàng nâng bước con đi'
    ],
    correct: 'A'
  }
];

export const getRealisticPlayCount = (game) => {
  if (typeof game?.playsCount === 'number' && game.playsCount >= 100) {
    return game.playsCount;
  }
  const idStr = String(game?.id || game?.title || game?.engineType || 'edu-game');
  let hash = 0;
  for (let i = 0; i < idStr.length; i++) {
    hash = (hash * 31 + idStr.charCodeAt(i)) % 100000;
  }
  // Generates a nice deterministic number between 115 and 281
  const baseMock = 115 + (Math.abs(hash) % 167);
  const extra = (typeof game?.playsCount === 'number' && game.playsCount > 0) ? game.playsCount : 0;
  return baseMock + extra;
};

// Sắp xếp danh sách game theo thứ tự bảng chữ cái tiếng Việt (A -> Z)
export const sortGamesAlphabetically = (list) => {
  if (!Array.isArray(list)) return [];
  const cleanTitle = (t) => String(t || '').replace(/^[\p{Emoji}\p{Extended_Pictographic}\s—–\-_.,!@#$%^&*()]+/u, '').trim();
  const collator = typeof Intl !== 'undefined' && Intl.Collator 
    ? new Intl.Collator('vi', { numeric: true, sensitivity: 'base' }) 
    : null;
  return [...list].sort((a, b) => {
    const tA = cleanTitle(a?.title || a?.name || a?.lessonTitle || '');
    const tB = cleanTitle(b?.title || b?.name || b?.lessonTitle || '');
    if (collator) {
      return collator.compare(tA, tB);
    }
    return tA.localeCompare(tB, 'vi', { numeric: true, sensitivity: 'base' });
  });
};

const INITIAL_BASE_GAMES = [
  {
    id: 'millionaire',
    title: 'Ai Là Triệu Phú',
    subtitle: 'Đấu Trí 15 Câu Hỏi Kịch Tính',
    category: 'Trắc nghiệm kịch tính',
    icon: '💰',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
    description: 'Chinh phục thang thưởng 15 mốc câu hỏi với đầy đủ âm thanh kịch tính và quyền trợ giúp.',
    engineType: 'millionaire',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'pose-imitation-game',
    title: 'Bắt chước nhanh - Cơ hội lớn',
    subtitle: 'Nhận Diện Tư Thế Cơ Thể Chọn Đáp Án',
    category: 'Tương tác AI Camera',
    icon: '🏃‍♂️',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
    description: 'Học sinh nhìn tư thế minh họa trên từng ô đáp án và bắt chước đúng động tác cơ thể để ghi điểm lớn!',
    engineType: 'pose-imitation',
    playsCount: 0,
    defaultQuestions: [
      {
        question: 'Lớp vật chất tơi xốp nằm trên bề mặt các lục địa được gọi là gì?',
        options: ['Đất', 'Manti', 'Nhân'],
        correct: 'A'
      },
      {
        question: 'Khí nào chiếm tỷ lệ lớn nhất trong không khí?',
        options: ['Khí Nitơ', 'Khí Ôxi', 'Khí Cacbonic'],
        correct: 'A'
      },
      {
        question: 'Hành tinh nào gần Mặt Trời nhất trong Hệ Mặt Trời?',
        options: ['Sao Thủy', 'Sao Kim', 'Trái Đất'],
        correct: 'A'
      }
    ]
  },
  {
    id: 'fruit-ninja-quiz',
    title: 'Chém Hoa Quả / Bắt Bong Bóng',
    subtitle: 'Chém Trái Cây / Bong Bóng Mang Đáp Án Đúng Duy Nhất',
    category: 'Hành động & Phản xạ',
    icon: '🍉',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
    description: 'Nhiều quả bong bóng / trái cây chứa các đáp án khác nhau liên tục bay lên từ bên dưới. Nhanh tay chém đúng 1 đáp án đúng duy nhất!',
    engineType: 'fruit-ninja',
    playsCount: 0,
    defaultQuestions: FRUIT_NINJA_SAMPLE_QUESTIONS
  },
  {
    id: 'magic-hat-quiz',
    title: 'Chiếc Mũ Ma Thuật — Hộp Quà Bí Mật',
    subtitle: 'Mũ Ảo Thuật Gia Triệu Hồi Học Sinh Bất Ngờ',
    category: 'Gọi tên và chia nhóm',
    isStudentPicker: true,
    icon: '🎩',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #831843 100%)',
    description: 'Chiếc mũ ma thuật rực rỡ và hộp quà bí mật. Khi thầy cô bấm triệu hồi, chiếc mũ rung rinh phát sáng và chú Thỏ Ma Thuật chui ra mang theo tên học sinh được gọi!',
    engineType: 'magic-hat',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'magic-grimoire-quiz',
    title: 'Cổ Thư Triệu Hồi — AI Nhận Diện Cử Chỉ Tay',
    subtitle: 'Vẫy Tay Trước Camera AI Triệu Hồi Học Sinh',
    category: 'Gọi tên và chia nhóm',
    isStudentPicker: true,
    icon: '📜',
    gradient: 'linear-gradient(135deg, #d97706 0%, #78350f 100%)',
    description: 'Tích hợp Camera Webcam AI nhận diện cử chỉ tay. Học sinh hoặc thầy cô vẫy tay trước camera, Cổ Thư Ma Thuật lật trang ảo diệu chọn ra học sinh may mắn!',
    engineType: 'magic-grimoire',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'minesweeper-quiz',
    title: 'Dò Mìn Phiêu Lưu',
    subtitle: 'Vượt Bãi Mìn Giải Đố 3 Mạng',
    category: 'Thử thách phiêu lưu',
    icon: '💣',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)',
    description: 'Vượt bãi mìn phiêu lưu với 3 mạng sống. Chọn đúng ô an toàn và giải đố để tích điểm.',
    engineType: 'minesweeper',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'mosquito-slayer-game',
    title: 'Dũng Sĩ Diệt Muỗi',
    subtitle: 'Tương Tác Camera Đập Muỗi Đối Kháng 2 Đội',
    category: 'Tương tác AI Camera',
    icon: '🦟',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)',
    description: 'Màn hình chia 2 đội Xanh - Vàng. Các chú muỗi mang đáp án A-B-C-D bay lượn tự do. Học sinh vung tay đập trúng chú muỗi mang đáp án đúng trên webcam để ghi điểm ngoạn mục!',
    engineType: 'mosquito-slayer',
    playsCount: 0,
    defaultQuestions: [
      {
        question: 'Thủ đô của nước Cộng hòa Xã hội Chủ nghĩa Việt Nam là gì?',
        options: ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Huế'],
        correct: 'A'
      },
      {
        question: 'Đỉnh núi nào cao nhất thế giới hiện nay?',
        options: ['Phan Xi Păng', 'K2', 'Everest', 'Phú Sĩ'],
        correct: 'C'
      },
      {
        question: 'Khí nào chiếm thể tích lớn nhất trong bầu khí quyển Trái Đất?',
        options: ['Khí Nitơ', 'Khí Ôxi', 'Khí Hiđrô', 'Khí Cacbonic'],
        correct: 'A'
      },
      {
        question: 'Hành tinh nào gần Mặt Trời nhất trong Hệ Mặt Trời?',
        options: ['Sao Kim', 'Trái Đất', 'Sao Hỏa', 'Sao Thủy'],
        correct: 'D'
      }
    ]
  },
  {
    id: 'pirate-ship-battle-game',
    title: 'Đại Chiến Tàu Cướp Biển',
    subtitle: 'Bắn Đại Bác Bán Tùy Biến Giảm Máu Tàu Đối Phương',
    category: 'Đối kháng Đội nhóm',
    icon: '🏴‍☠️',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    thumbnail: '/thumbnails/thumb_pirate_ship_battle.jpg',
    description: 'Hai thuyền cướp biển nghênh chiến trên biển. Trả lời đúng để bắn quả đại bác với đường bay cầu cầu đánh chìm tàu đối thủ!',
    engineType: 'pirate-ship-battle',
    playsCount: 0,
    defaultQuestions: []
  },
  {
    id: 'jeopardy-quiz',
    title: 'Đấu Trí Jeopardy',
    subtitle: 'Ma Trận Bảng Điểm Jeopardy Kịch Tính',
    category: 'Đối kháng Đội nhóm',
    icon: '🟨',
    gradient: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
    description: 'Đấu trí ma trận 20 ô thuộc 5 chủ đề. Đằng sau mỗi ô chứa câu hỏi trắc nghiệm hoặc các sự kiện bí ẩn: Thưởng điểm, Trừ điểm, Mất lượt, Nhân đôi (x2) hoặc Mất trắng điểm số!',
    engineType: 'jeopardy',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'knowledge-train',
    title: 'Đoàn Tàu Tri Thức',
    subtitle: 'Kéo Thả Ghép Toa Tàu',
    category: 'Kéo thả thứ tự',
    icon: '🚂',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
    description: 'Kéo thả các toa tàu theo đúng thứ tự logic hoặc nối chuỗi câu hỏi với đáp án tương ứng.',
    engineType: 'train',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'marble-race-quiz',
    title: 'Đua Bi Sinh Tử — Gọi Tên Học Sinh Lên Bảng',
    subtitle: 'Đua Bi Thác Đổ Vật Lý 2D / Về Nhất Lên Bảng Trả Lời',
    category: 'Gọi tên và chia nhóm',
    isStudentPicker: true,
    icon: '🏁',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
    description: 'Mô phỏng đường đua bi rơi thác đổ tự do với đệm nảy pinball, dốc zíc-zắc, cánh quạt tử thần, bệ nitro, cổng dịch chuyển, bãi chốt Galton và phễu cổ chai! Tự động cập nhật bảng xếp hạng, minimap và diễn biến trực tiếp.',
    engineType: 'marble-race',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'math-sack-race-game',
    title: 'Đua Nhảy Bao Bố Trắc Nghiệm',
    subtitle: 'Thi Đấu Trắc Nghiệm 2 Đội Nhảy Bao Bố Về Đích',
    category: 'Đối kháng Đội nhóm',
    icon: '🦘',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    thumbnail: '/thumbnails/thumb_math_sack_race.jpg',
    description: 'Hai đội chơi thi đấu chọn đáp án trắc nghiệm A, B, C, D để nhảy bao bố tiến về đích!',
    engineType: 'math-sack-race',
    playsCount: 0,
    defaultQuestions: []
  },
  {
    id: 'turtle-race-quiz',
    title: 'Đua Rùa Gọi Tên — Học Sinh May Mắn',
    subtitle: 'Cuộc Đua Rùa Chọn Học Sinh May Mắn Nhận Thưởng',
    category: 'Gọi tên và chia nhóm',
    isStudentPicker: true,
    icon: '🐢',
    gradient: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
    description: 'Mỗi con rùa gắn tên 1 học sinh. Khi bấm Đua!, các con rùa bò nảy lửa trên đường đua về đích để chọn ra học sinh may mắn!',
    engineType: 'turtle-race',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'duck-race-quiz',
    title: 'Đua Vịt Gọi Tên — Học Sinh May Mắn',
    subtitle: 'Cuộc Đua Vịt Gọi Tên / Chọn Học Sinh Nhận Thưởng',
    category: 'Gọi tên và chia nhóm',
    isStudentPicker: true,
    icon: '🦆',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    description: 'Mỗi con vịt gắn với 1 học sinh. Khi bấm Đua!, các con vịt bơi nảy lửa trên sông về đích để chọn ra 1 hoặc nhiều học sinh may mắn nhận thưởng!',
    engineType: 'duck-race',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'car-race-quiz',
    title: 'Đua Xe Kiến Thức',
    subtitle: 'Cuộc Đua Xe Tốc Độ Đố Vui',
    category: 'Đối kháng Đội nhóm',
    icon: '🏎️',
    gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    description: 'Cuộc đua tốc độ 2-4 xe: Mỗi câu trả lời đúng giúp xe đua bứt phá tiến về đích.',
    engineType: 'car-race',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'student-group-divider-quiz',
    title: 'Game Chia Nhóm Học Sinh — Phân Đội Bí Mật',
    subtitle: 'Chia Nhóm Tự Động / Hồi Hộp Bí Mật & Hào Hứng Cho Học Sinh',
    category: 'Gọi tên và chia nhóm',
    isStudentPicker: true,
    icon: '🧩',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    description: 'Chia nhóm học sinh tùy chọn số nhóm đầu ra (2-8 nhóm). Giao diện bóc thăm bí mật hồi hộp với nhạc nền kịch tính, thẻ bí mật, tráo lại nhóm và sao chép/xuất kết quả!',
    engineType: 'student-group-divider',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'claw-machine-quiz',
    title: 'Gắp Thú Gọi Tên — Siêu Thị Gấu Bông',
    subtitle: 'Gắp Thú Bông Ngẫu Nhiên Chọn Học Sinh May Mắn',
    category: 'Gọi tên và chia nhóm',
    isStudentPicker: true,
    icon: '🧸',
    gradient: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
    description: 'Mô phỏng máy gắp thú bông siêu thị. Mỗi gấu bông gắn tên 1 học sinh, tay gắp cơ học sẽ hạ xuống gắp ngẫu nhiên gấu bông để chọn ra học sinh lên bảng nhận thưởng!',
    engineType: 'claw-machine',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'jungle-rescue-quiz',
    title: 'Giải Cứu Rừng Xanh - Diệt Tan Quái Vật',
    subtitle: 'Phiêu Lưu Diệt Quái Khủng Long & Săn Rương Kho Báu',
    category: 'Thử thách phiêu lưu',
    icon: '🦖',
    gradient: 'linear-gradient(135deg, #15803d 0%, #047857 100%)',
    description: 'Vượt qua khu rừng thần thoại, chiến đấu diệt tan các loại quái vật khủng long và mở rương kho báu vàng bạc nhận 10 điểm thưởng!',
    engineType: 'jungle-rescue',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'heart-puzzle-2010-game',
    title: 'Giải Mã Bức Tranh 20/10 - Mẹ Yêu Con',
    subtitle: 'Tô Đỏ Trái Tim Tri Ân Mẹ - Chào Mừng 20/10',
    category: 'Chủ đề 20/10',
    icon: '💖',
    gradient: 'linear-gradient(135deg, #be123c 0%, #e11d48 50%, #9f1239 100%)',
    description: 'Chào mừng ngày Phụ nữ Việt Nam 20/10! Trả lời đúng các câu hỏi để tô đỏ từng ô trong trái tim. Đội nào hoàn thành trước sẽ làm hiện ra bức tranh Mẹ Yêu Con ấm áp và giành chiến thắng!',
    engineType: 'heart-reveal-2010',
    playsCount: 0,
    isFeatured: true,
    badge: 'MỚI 20/10',
    tags: ['20/10', '20-10', 'phụ nữ việt nam', 'mẹ yêu con', 'trái tim', 'giải mã', 'đối kháng', 'chủ đề 20/10'],
    defaultQuestions: HEART_2010_SAMPLE_QUESTIONS
  },
  {
    id: 'mystery-gift',
    title: 'Hộp Quà Bí Mật',
    subtitle: 'Mở Hộp Quà & Nhận Điểm Thưởng',
    category: 'Bất ngờ & May mắn',
    icon: '🎁',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
    description: 'Học sinh chọn các hộp quà bí ẩn, trả lời câu hỏi đúng để mở điểm thưởng hoặc quà may mắn.',
    engineType: 'mystery-box',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'tug-of-war-dual-game',
    title: 'Kéo Co Kiến Thức',
    subtitle: 'Đội Kháng 2 Bên Trả Lời Đồng Thời',
    category: 'Đối kháng Đội nhóm',
    icon: '🪢',
    gradient: 'linear-gradient(135deg, #2563eb 0%, #dc2626 100%)',
    description: 'Hai đội tự trả lời riêng câu hỏi bên phần màn hình của mình cùng lúc, kéo dây nảy lửa về phía đội mình!',
    engineType: 'tug-of-war-dual',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'matching-pairs-quiz',
    title: 'Kéo Thả Nối Ý',
    subtitle: 'Ghép Cặp Cột A & Cột B',
    category: 'Ghi nhớ & Ghép cặp',
    icon: '🔗',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    description: 'Tạo bài trắc nghiệm kéo thả nối ý: Ghép khái niệm Cột A với giải thích tương ứng Cột B.',
    engineType: 'matching-pairs',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'tower-builder-game',
    title: 'Kiến Trúc Sư Tri Thức',
    subtitle: 'Thi Đấu Xây Nhà & Tháp Tri Thức',
    category: 'Đối kháng Đội nhóm',
    icon: '🏗️',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
    description: 'Trả lời đúng câu hỏi để lựa chọn Ngói, Gỗ hoặc Gạch xây từng tầng nhà cao vút. Đội xây tòa tháp cao nhất sẽ dành chiến thắng!',
    engineType: 'tower-builder',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'picture-flip',
    title: 'Lật Mảnh Ghép Bí Mật',
    subtitle: 'Giải Ô Mở Tranh',
    category: 'Khám phá bức ảnh',
    icon: '🖼️',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    description: 'Trả lời đúng các ô câu hỏi để lật mở từng mảnh mảnh ghép của bức ảnh chủ đề đằng sau.',
    engineType: 'picture-reveal',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'mario-race-game',
    title: 'Mario Phiêu Lưu Tri Thức',
    subtitle: 'Cuộc Đua Chướng Ngại Vật Retro 8-bit',
    category: 'Đối kháng Đội nhóm',
    icon: '🍄',
    gradient: 'linear-gradient(135deg, #ef4444 0%, #3b82f6 100%)',
    description: '4 đội Mario xuất phát cùng lúc trên đường đua Super Mario retro. Trả lời đúng đập vỡ hộp bí ẩn (?) ăn nấm tăng tốc và ném mai rùa chặn đối thủ cán đích lâu đài!',
    engineType: 'mario-race',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'geo-earth-structure-game',
    title: '🌍 Mô Hình 3D Bóc Tách Cấu Tạo Bên Trong Trái Đất',
    subtitle: 'Bóc Tách 5 Lớp SGK: Vỏ Trái Đất, Manti Trên, Manti Dưới, Nhân Ngoài & Nhân Trong',
    category: 'Khám phá 3D',
    subject: 'Địa Lý',
    icon: '🌍',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0d9488 100%)',
    description: 'Mô hình 3D bóc tách 5 lớp cấu tạo Trái Đất theo chuẩn SGK Địa lý 6 & GDPT 2018 với 360 tia hướng tâm chân thực, bảng thông số nhiệt độ & áp suất từng lớp.',
    engineType: 'geo-3d-model',
    interactiveType: 'geo_earth_structure',
    playsCount: 0,
    defaultQuestions: []
  },
  {
    id: 'geo-3d-experiments-game',
    title: '🌐 Mô Hình 3D Địa Lý — Lái Phi Thuyền Vũ Trụ',
    subtitle: 'Khám Phá 3D Hệ Mặt Trời, Trái Đất, Núi Lửa & Lái Phi Thuyền',
    category: 'Khám phá 3D',
    subject: 'Địa Lý',
    icon: '🛸',
    gradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
    description: 'Tập hợp 7 mô hình 3D trực quan môn Địa Lý 6: Vũ Trụ, Trái Đất, Nhật/Nguyệt Thực, Núi Lửa, Động Đất & Chế độ Lái Phi Thuyền Vũ Trụ 3D (WASD & AI Cử Chỉ Tay).',
    engineType: 'geo-3d-model',
    playsCount: 0,
    defaultQuestions: []
  },
  {
    id: 'khtn-virtual-lab-game',
    title: '🧪 Mô Phỏng Thí Nghiệm KHTN (3D Virtual Lab)',
    subtitle: 'Thực Hành & Mô Phỏng Vật Lý, Hóa Học, Sinh Học GDPT 2018',
    category: 'Khám phá 3D',
    subject: 'KHTN / Khoa Học',
    icon: '🧪',
    gradient: 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)',
    description: 'Thư viện mô phỏng thí nghiệm thực hành trực quan chuẩn SGK GDPT 2018: Định luật Ohm, Sự nở vì nhiệt, Cấu tạo nguyên tử, Phản ứng hóa học, Quang hợp & Tế bào.',
    engineType: 'khtn-virtual-lab',
    playsCount: 0,
    defaultQuestions: []
  },
  {
    id: 'head-tilt-quiz',
    title: 'Nghiêng Đầu Chuẩn - Đáp Án Đúng',
    subtitle: 'Nhận Diện Camera Nghiêng Đầu Chọn Đáp Án',
    category: 'Tương tác AI Camera',
    icon: '👤',
    gradient: 'linear-gradient(135deg, #00a8ff 0%, #ff5252 100%)',
    description: 'Bật camera máy tính, học sinh nghiêng đầu sang trái hoặc phải để lựa chọn đáp án đúng cực mượt!',
    engineType: 'head-tilt',
    playsCount: 0,
    defaultQuestions: [
      {
        question: 'Thủ đô của Nhật Bản là thành phố nào?',
        options: ['Osaka', 'Tokyo'],
        correct: 'B'
      },
      {
        question: 'Sông Níl dài nhất thế giới nằm ở châu lục nào?',
        options: ['Châu Phi', 'Châu Á'],
        correct: 'A'
      },
      {
        question: 'Số 17 là số nguyên tố hay hợp số?',
        options: ['Số nguyên tố', 'Hợp số'],
        correct: 'A'
      }
    ]
  },
  {
    id: 'crossword-lock',
    title: 'Ô Chữ Khóa Bí Mật',
    subtitle: 'Giải Ô Chữ Tìm Từ Khóa',
    category: 'Tư duy từ ngữ',
    icon: '🧩',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    description: 'Giải các câu hỏi hàng ngang để lật mở các chữ cái của Từ Khóa Bí Mật ở hàng dọc.',
    engineType: 'crossword',
    playsCount: 0,
    defaultQuestions: CROSSWORD_SAMPLE_QUESTIONS
  },
  {
    id: 'astronaut-quiz',
    title: 'Phi Hành Gia Lái Phi Thuyền — Thám Hiểm Vũ Trụ',
    subtitle: 'Lái Phi Thuyền Vũ Trụ Hạ Cánh Chọn Học Sinh May Mắn',
    category: 'Gọi tên và chia nhóm',
    isStudentPicker: true,
    icon: '🚀',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #1e1b4b 100%)',
    description: 'Trò chơi lái phi thuyền vũ trụ không gian huyền ảo. Đếm ngược 5s kịch tính, tên lửa rực rỡ cất cánh và hạ cánh ngẫu nhiên xuống hành tinh gắn tên 1 học sinh may mắn!',
    engineType: 'astronaut-explorer',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'flashcard-match',
    title: 'Thẻ Ghi Nhớ Flashcard',
    subtitle: 'Lật Thẻ Ghép Cặp Khái Niệm',
    category: 'Ghi nhớ & Ghép cặp',
    icon: '🎴',
    gradient: 'linear-gradient(135deg, #10b981 0%, #f59e0b 100%)',
    description: 'Lật mở các thẻ để ghép đúng cặp Thuật ngữ - Định nghĩa hoặc Câu hỏi - Đáp án.',
    engineType: 'flashcard',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'indoor-pe-dance-game',
    title: 'Thử thách thể dục',
    subtitle: 'AI Camera Nhận Diện & Chấm Điểm Thể Dục Lớp Học',
    category: 'Tương tác AI Camera',
    icon: '🏃‍♂️',
    gradient: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    description: 'Chiếu video bài tập thể dục / nhảy mẫu lên màn hình. AI Camera nhận diện chuyển động khung xương học sinh và chấm điểm thời gian thực trên thang điểm 100!',
    engineType: 'indoor-pe-dance',
    playsCount: 0,
    defaultQuestions: []
  },
  {
    id: 'flying-words-quiz',
    title: 'Từ Ngữ Biết Bay',
    subtitle: 'Bắt Mây Chữ Ghép Thành Câu',
    category: 'Tư duy ngữ pháp',
    icon: '✈️',
    gradient: 'linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)',
    description: 'Bắt các mây từ đang bay trên bầu trời để sắp xếp đúng thứ tự ngữ pháp thành câu hoàn chỉnh.',
    engineType: 'flying-words',
    playsCount: 0,
    defaultQuestions: SAMPLE_QUESTIONS
  },
  {
    id: 'bouncing-words-game',
    title: 'Từ Ơi, Đứng Lại!',
    subtitle: 'Thẻ Từ Vựng Bay & Ghép Câu Hoàn Chỉnh',
    category: 'Ôn tập Từ vựng',
    icon: '☁️',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)',
    thumbnail: '/thumbnails/thumb_bouncing_words.jpg',
    description: 'Các thẻ từ vựng di chuyển bay lơ lửng liên tục trên màn hình. Học sinh quan sát nhanh và nhấp chọn hoặc gõ thành câu hoàn chỉnh!',
    engineType: 'bouncing-words',
    playsCount: 0,
    defaultQuestions: []
  }

];

INITIAL_BASE_GAMES.forEach((g) => {
  if (typeof g.playsCount !== 'number' || g.playsCount < 100) {
    g.playsCount = getRealisticPlayCount(g);
  }
});

// Sample Initial Saved Teacher Games
// Sample Initial Saved Teacher Games (Admin & Seed Games)
const INITIAL_SAVED_GAMES = [
  {
    id: 'saved_sample_geo_earth_structure',
    userId: 'user_admin',
    baseGameId: 'geo-earth-structure-game',
    title: '🌍 Mô Hình 3D Bóc Tách Cấu Tạo Bên Trong Trái Đất',
    lessonTitle: '🌍 Mô Hình 3D Bóc Tách Cấu Tạo Bên Trong Trái Đất',
    subject: 'Địa Lý',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0d9488 100%)',
    icon: '🌍',
    engineType: 'geo-3d-model',
    interactiveType: 'geo_earth_structure',
    description: 'Mô hình 3D bóc tách 5 lớp cấu tạo Trái Đất theo chuẩn SGK Địa lý 6 & GDPT 2018 với 360 tia hướng tâm chân thực, bảng thông số nhiệt độ & áp suất từng lớp.',
    questions: [],
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_indoor_pe',
    userId: 'user_admin',
    baseGameId: 'indoor-pe-dance-game',
    title: 'Thử thách thể dục',
    lessonTitle: 'Thử thách thể dục',
    subject: 'Thể Dục / Vận Động',
    gradient: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    icon: '🏃‍♂️',
    engineType: 'indoor-pe-dance',
    description: 'Chức năng thể dục lớp học ngày mưa: Trình chiếu video động tác mẫu và nhận diện khung xương học sinh qua Camera để chấm điểm 100 theo thời gian thực!',
    questions: [],
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_mosquito_slayer',
    userId: 'user_admin',
    baseGameId: 'mosquito-slayer-game',
    title: '🦟 Dũng Sĩ Diệt Muỗi',
    lessonTitle: '🦟 Dũng Sĩ Diệt Muỗi',
    subject: 'Khoa Học / KHTN',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)',
    icon: '🦟',
    engineType: 'mosquito-slayer',
    description: 'Game camera tương tác đập muỗi đối kháng 2 đội. Học sinh vung tay đập trúng chú muỗi mang đáp án đúng trên webcam để ghi điểm ngoạn mục!',
    questions: [
      {
        question: 'Thủ đô của nước Cộng hòa Xã hội Chủ nghĩa Việt Nam là gì?',
        options: ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Huế'],
        correct: 'A'
      },
      {
        question: 'Đỉnh núi nào cao nhất thế giới hiện nay?',
        options: ['Phan Xi Păng', 'K2', 'Everest', 'Phú Sĩ'],
        correct: 'C'
      },
      {
        question: 'Khí nào chiếm thể tích lớn nhất trong bầu khí quyển Trái Đất?',
        options: ['Khí Nitơ', 'Khí Ôxi', 'Khí Hiđrô', 'Khí Cacbonic'],
        correct: 'A'
      },
      {
        question: 'Hành tinh nào gần Mặt Trời nhất trong Hệ Mặt Trời?',
        options: ['Sao Kim', 'Trái Đất', 'Sao Hỏa', 'Sao Thủy'],
        correct: 'D'
      }
    ],
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_geo_3d',
    userId: 'user_admin',
    baseGameId: 'geo-3d-experiments-game',
    title: '🌐 Mô Hình 3D Địa Lý — Lái Phi Thuyền Vũ Trụ',
    lessonTitle: '🌐 Mô Hình 3D Địa Lý — Lái Phi Thuyền Vũ Trụ',
    subject: 'Địa Lý',
    gradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
    icon: '🛸',
    engineType: 'geo-3d-model',
    description: 'Tập hợp 7 mô hình 3D trực quan môn Địa Lý 6: Vũ Trụ, Trái Đất, Nhật/Nguyệt Thực, Núi Lửa, Động Đất & Chế độ Lái Phi Thuyền Vũ Trụ 3D (WASD & AI Cử Chỉ Tay).',
    questions: [],
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_astronaut',
    userId: 'user_admin',
    baseGameId: 'astronaut-quiz',
    title: 'Phi Hành Gia Lái Phi Thuyền — Thám Hiểm Vũ Trụ',
    lessonTitle: 'Phi Hành Gia Lái Phi Thuyền — Thám Hiểm Vũ Trụ',
    subject: 'Địa Lý',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #1e1b4b 100%)',
    icon: '🚀',
    engineType: 'astronaut-explorer',
    description: 'Trò chơi lái phi thuyền thám hiểm vũ trụ không gian. Đếm ngược 5s kịch tính, tên lửa rực rỡ cất cánh và hạ cánh ngẫu nhiên chọn học sinh may mắn!',
    questions: SAMPLE_QUESTIONS,
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_mario',
    userId: 'user_admin',
    baseGameId: 'mario-race-game',
    title: 'Mario Phiêu Lưu Tri Thức - Đường Đua Retro',
    lessonTitle: 'Mario Phiêu Lưu Tri Thức - Đường Đua Retro',
    subject: 'Địa Lý',
    gradient: 'linear-gradient(135deg, #ef4444 0%, #3b82f6 100%)',
    icon: '🍄',
    engineType: 'mario-race',
    description: 'Cuộc đua Mario chướng ngại vật trắc nghiệm retro 8-bit với các vật phẩm nấm tăng tốc, ngôi sao và mai rùa chặn đối thủ',
    questions: SAMPLE_QUESTIONS,
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_tower',
    userId: 'user_admin',
    baseGameId: 'tower-builder-game',
    title: 'Kiến Trúc Sư Tri Thức - Thi Đấu Xây Tháp',
    lessonTitle: 'Kiến Trúc Sư Tri Thức - Thi Đấu Xây Tháp',
    subject: 'Địa Lý',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #f59e0b 100%)',
    icon: '🏗️',
    engineType: 'tower-builder',
    description: 'Bài game thi đấu xây nhà dựa trên độ khó vật liệu Ngói, Gỗ, Gạch và các câu hỏi học tập sinh động',
    questions: SAMPLE_QUESTIONS,
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_2010',
    userId: 'user_admin',
    baseGameId: 'heart-puzzle-2010-game',
    title: 'Giải Mã Bức Tranh 20/10 - Mẹ Yêu Con',
    lessonTitle: 'Giải Mã Bức Tranh 20/10 - Mẹ Yêu Con',
    subject: 'Hoạt động trải nghiệm',
    gradient: 'linear-gradient(135deg, #be123c 0%, #e11d48 50%, #9f1239 100%)',
    icon: '💖',
    engineType: 'heart-reveal-2010',
    description: 'Trò chơi thi đua giải mã bức tranh trái tim Mẹ Hôn Con chào mừng ngày Phụ nữ Việt Nam 20/10 với 2 chế độ Bảng Cảm Ứng và Máy Chiếu',
    questions: HEART_2010_SAMPLE_QUESTIONS,
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_1',
    userId: 'user_admin',
    baseGameId: 'tug-of-war-dual-game',
    title: 'Địa Lý 7 - Khám Phá Châu Âu',
    lessonTitle: 'Địa Lý 7 - Khám Phá Châu Âu',
    subject: 'Địa Lý',
    gradient: 'linear-gradient(135deg, #2563eb 0%, #dc2626 100%)',
    icon: '🪢',
    engineType: 'tug-of-war-dual',
    description: 'Bài game kéo co kiến thức Địa Lý 7 dành riêng cho lớp học',
    questions: SAMPLE_QUESTIONS,
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_2',
    userId: 'user_admin',
    baseGameId: 'millionaire',
    title: 'Ôn Tập Tổng Hợp Học Kỳ 1 - Địa Lý',
    lessonTitle: 'Ôn Tập Tổng Hợp Học Kỳ 1 - Địa Lý',
    subject: 'Địa Lý',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
    icon: '💰',
    engineType: 'millionaire',
    description: 'Bài game Ai Là Triệu Phú ôn tập học kỳ 1',
    questions: SAMPLE_QUESTIONS,
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_3',
    userId: 'user_admin',
    baseGameId: 'fruit-ninja-quiz',
    title: 'Địa Lý 12 - Tự Nhiên & Dân Cư Việt Nam',
    lessonTitle: 'Địa Lý 12 - Tự Nhiên & Dân Cư Việt Nam',
    subject: 'Địa Lý',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
    icon: '🍉',
    engineType: 'fruit-ninja',
    description: 'Trắc nghiệm phản xạ chém trái cây Địa Lý 12',
    questions: FRUIT_NINJA_SAMPLE_QUESTIONS,
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_4',
    userId: 'user_admin',
    baseGameId: 'picture-flip',
    title: 'Địa Lý 10 - Vũ Trụ & Trái Đất',
    lessonTitle: 'Địa Lý 10 - Vũ Trụ & Trái Đất',
    subject: 'Địa Lý',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    icon: '🖼️',
    engineType: 'picture-reveal',
    description: 'Lật mở bức ảnh bí mật chủ đề Vũ trụ và các hành tinh trong Hệ Mặt Trời',
    questions: SAMPLE_QUESTIONS,
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_5',
    userId: 'user_admin',
    baseGameId: 'jeopardy-quiz',
    title: 'Đấu Trí Jeopardy - Địa Lý Các Ngành Kinh Tế',
    lessonTitle: 'Đấu Trí Jeopardy - Địa Lý Các Ngành Kinh Tế',
    subject: 'Địa Lý',
    gradient: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
    icon: '🟨',
    engineType: 'jeopardy',
    description: 'Đấu trí ma trận 20 ô thử thách kiến thức Địa Lý kinh tế Việt Nam',
    questions: SAMPLE_QUESTIONS,
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_6',
    userId: 'user_admin',
    baseGameId: 'head-tilt-quiz',
    title: 'Nghiêng Đầu Chuẩn - Địa Lý Việt Nam',
    lessonTitle: 'Nghiêng Đầu Chuẩn - Địa Lý Việt Nam',
    subject: 'Địa Lý',
    gradient: 'linear-gradient(135deg, #00a8ff 0%, #ff5252 100%)',
    icon: '👤',
    engineType: 'head-tilt',
    description: 'Bật camera nghiêng đầu chọn đáp án đúng Địa Lý',
    questions: [
      { question: 'Sông Níl dài nhất thế giới nằm ở châu lục nào?', options: ['Châu Phi', 'Châu Á'], correct: 'A' },
      { question: 'Thủ đô của Nhật Bản là thành phố nào?', options: ['Osaka', 'Tokyo'], correct: 'B' },
      { question: 'Việt Nam thuộc khu vực nào?', options: ['Đông Nam Á', 'Đông Á'], correct: 'A' }
    ],
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_bouncing_words',
    userId: 'user_admin',
    baseGameId: 'bouncing-words-game',
    title: 'Từ Ơi, Đứng Lại! - Xếp Thẻ Từ Bay',
    lessonTitle: 'Từ Ơi, Đứng Lại! - Xếp Thẻ Từ Bay',
    subject: 'Ngữ Văn / Tiếng Anh',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)',
    icon: '☁️',
    engineType: 'bouncing-words',
    thumbnail: '/thumbnails/thumb_bouncing_words.jpg',
    description: 'Các thẻ từ vựng di chuyển bay lơ lửng liên tục trên màn hình. Học sinh quan sát nhanh và nhấp chọn hoặc gõ thành câu hoàn chỉnh!',
    questions: [],
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_math_sack',
    userId: 'user_admin',
    baseGameId: 'math-sack-race-game',
    title: 'Đua Nhảy Bao Bố Toán Học - Bàn Phím Số Numpad',
    lessonTitle: 'Đua Nhảy Bao Bố Toán Học - Bàn Phím Số Numpad',
    subject: 'Toán Học',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    icon: '🦘',
    engineType: 'math-sack-race',
    thumbnail: '/thumbnails/thumb_math_sack_race.jpg',
    description: 'Hai bàn phím số Numpad cảm ứng 2 bên cho 2 học sinh thi đấu tính nhẩm nhảy bao bố về đích!',
    questions: [],
    updatedAt: new Date().toISOString().split('T')[0]
  },
  {
    id: 'saved_sample_pirate_ship',
    userId: 'user_admin',
    baseGameId: 'pirate-ship-battle-game',
    title: 'Đại Chiến Tàu Cướp Biển - Bắn Đại Bác Biển',
    lessonTitle: 'Đại Chiến Tàu Cướp Biển - Bắn Đại Bác Biển',
    subject: 'Tổng Hợp',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    icon: '🏴‍☠️',
    engineType: 'pirate-ship-battle',
    thumbnail: '/thumbnails/thumb_pirate_ship_battle.jpg',
    description: 'Hai thuyền cướp biển nghênh chiến trên biển. Trả lời đúng để bắn quả đại bác với đường bay cầu cầu đánh chìm tàu đối thủ!',
    questions: [],
    updatedAt: new Date().toISOString().split('T')[0]
  }
];

const INITIAL_ADMIN_SLIDES = [
  {
    id: 'slide_bai4_lienminhchauau',
    title: 'Địa Lí 7 - Bài 4: Liên minh Châu Âu',
    subject: 'Địa Lí',
    grade: 'Lớp 7',
    lesson: 'Bài 4',
    bookSeries: 'Kết Nối Tri Thức',
    author: 'Thầy Hảo Địa Lí',
    slidesCount: 36,
    fileType: 'pdf',
    pdfUrl: '/slides/bai4_lienminhchauau.pdf',
    driveUrl: 'https://drive.google.com',
    description: 'Slide bài giảng tương tác Địa Lí 7 Bài 4: Liên minh Châu Âu (36 slide chuẩn, sắc nét, hỗ trợ trình chiếu trực tiếp trên hệ thống)',
    createdAt: '2026-10-14'
  },
  {
    id: 'slide_hao_1',
    title: 'Địa Lý 12 - Bài 1: Vị trí địa lý và phạm vi lãnh thổ Việt Nam',
    subject: 'Địa Lý',
    grade: 'Khối 12',
    author: 'Thầy Hảo Địa Lí',
    slidesCount: 15,
    fileType: 'pdf',
    driveUrl: 'https://drive.google.com',
    description: 'Slide bài giảng tương tác Địa Lý 12 chuẩn định hướng thi Tốt nghiệp THPT',
    createdAt: '2026-01-10'
  },
  {
    id: 'slide_hao_2',
    title: 'Địa Lý 12 - Bài 2: Đất nước nhiều đồi núi & Ảnh hưởng thiên nhiên',
    subject: 'Địa Lý',
    grade: 'Khối 12',
    author: 'Thầy Hảo Địa Lí',
    slidesCount: 22,
    fileType: 'pptx',
    driveUrl: 'https://drive.google.com',
    description: 'Bài giảng phân tích địa hình đồi núi, đồng bằng và khoáng sản Việt Nam',
    createdAt: '2026-01-15'
  },
  {
    id: 'slide_hao_3',
    title: 'Địa Lý 10 - Bài 5: Vũ trụ, Hệ Mặt Trời và Các chuyển động của Trái Đất',
    subject: 'Địa Lý',
    grade: 'Khối 10',
    author: 'Thầy Hảo Địa Lí',
    slidesCount: 18,
    fileType: 'pdf',
    driveUrl: 'https://drive.google.com',
    description: 'Slide Trái Đất và Vũ trụ có chèn hình ảnh 3D và câu hỏi tương tác',
    createdAt: '2026-02-01'
  }
];

const INITIAL_ADMIN_FOLDERS = [
  {
    id: 'folder_hao_10',
    grade: 'Khối 10',
    title: 'Thư mục Kho Học Liệu & Giáo Án Địa Lý Khối 10 (Thầy Hảo)',
    folderUrl: 'https://drive.google.com',
    description: 'Tổng hợp giáo án, đề thi trắc nghiệm và slide bài giảng Địa 10',
    updatedAt: '2026-02-15'
  },
  {
    id: 'folder_hao_11',
    grade: 'Khối 11',
    title: 'Thư mục Bài Giảng & Đề Trắc Nghiệm Địa Lý Khối 11 (Thầy Hảo)',
    folderUrl: 'https://drive.google.com',
    description: 'Ngân hàng câu hỏi trắc nghiệm Địa 11 các khu vực Châu Á, Châu Âu, Mỹ Khối 11',
    updatedAt: '2026-02-18'
  },
  {
    id: 'folder_hao_12',
    grade: 'Khối 12',
    title: 'Thư mục Ngân Hàng Đề Thi & Ôn Thi Tốt Nghiệp THPT Khối 12 (Thầy Hảo)',
    folderUrl: 'https://drive.google.com',
    description: 'Bộ đề thi thử Tốt nghiệp THPT môn Địa Lý, sơ đồ tư duy & slide tổng ôn 12A1',
    updatedAt: '2026-03-01'
  }
];

const INITIAL_SKL_WEB_LINKS = [
  {
    id: 'link_1',
    title: 'Hệ Thống Quản Lý Học Tập Sky-Line (Portal)',
    url: 'https://sky-line.edu.vn',
    category: 'Hệ Thống Sky-Line',
    description: 'Trang thông tin & Cổng kết nối giáo dục Hệ thống Trường Sky-Line',
    icon: '🏫',
    color: '#0284c7',
    isFavorite: true,
    createdAt: '2026-03-01'
  },
  {
    id: 'link_2',
    title: 'K12Online - Nền Tảng Dạy Học Trực Tuyến',
    url: 'https://k12online.vn',
    category: 'Cổng Giáo Dục & Dạy Học',
    description: 'Hệ thống quản lý học tập và kiểm tra đánh giá trực tuyến cho học sinh & giáo viên',
    icon: '💻',
    color: '#059669',
    isFavorite: true,
    createdAt: '2026-03-01'
  },
  {
    id: 'link_3',
    title: 'Kho Học Liệu & SGK Điện Tử Học Liệu VN',
    url: 'https://hoclieu.vn',
    category: 'Sách & Học Liệu',
    description: 'Kho sách giáo khoa điện tử, bài tập tương tác và tài liệu tham khảo chính thức',
    icon: '📚',
    color: '#0d9488',
    isFavorite: true,
    createdAt: '2026-03-01'
  },
  {
    id: 'link_4',
    title: 'Canva Giáo Dục - Thiết Kế Bài Giảng',
    url: 'https://www.canva.com/education',
    category: 'Công Cụ Thiết Kế',
    description: 'Thiết kế slide bài giảng, infographic và tài liệu học tập trực quan sinh động',
    icon: '🎨',
    color: '#ec4899',
    isFavorite: true,
    createdAt: '2026-03-01'
  },
  {
    id: 'link_5',
    title: 'Google Drive Bài Giảng & Hồ Sơ Lớp',
    url: 'https://drive.google.com',
    category: 'Lưu Trữ & Bài Giảng',
    description: 'Thư mục lưu trữ tài liệu dạy học, giáo án và slide bài giảng cá nhân',
    icon: '☁️',
    color: '#f59e0b',
    isFavorite: true,
    createdAt: '2026-03-01'
  }
];

let isStorageInitRunning = false;
let hasSessionInitRun = false;
let isCloudSyncRunning = false;
let lastCloudSyncTime = 0;

export const StorageService = {
  // Safe helper to extract active user ID without invoking StorageService.init() recursively
  getEffectiveUserId: (userId) => {
    if (userId && typeof userId === 'string' && userId.trim()) return userId.trim();
    try {
      const userStr = localStorage.getItem(CURRENT_USER_KEY);
      if (userStr) {
        const u = JSON.parse(userStr);
        if (u && u.id && u.isLoggedIn !== false) return u.id;
      }
    } catch (e) {}
    return 'user_admin';
  },

  // Init storage safely without filling localStorage limit
  init: () => {
    if (isStorageInitRunning) return;
    if (hasSessionInitRun) return; // Fast-path: already initialized in this browser session
    isStorageInitRunning = true;

    try {
      // 0. Request Chrome Persistent Storage permission to prevent Chrome from ever evicting site data
      if (typeof window !== 'undefined' && navigator.storage && navigator.storage.persist) {
        navigator.storage.persist().catch(() => {});
      }

      // 0b. Restore active session CURRENT_USER_KEY from IndexedDB if LocalStorage was cleared
      if (!localStorage.getItem(CURRENT_USER_KEY)) {
        IDBStorageService.getItem(CURRENT_USER_KEY).then(idbSession => {
          if (idbSession && idbSession.isLoggedIn) {
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(idbSession));
          }
        }).catch(() => {});
      }

      // 1. Purge heavy snapshot key if present to free up 2.5MB+ of local storage space
      try {
        localStorage.removeItem('gvd_auto_backup_snapshot');
      } catch (e) {}

      // 1b. Clean unwanted test students (Tran Thi B, Nguyen Van A) from homeroom records
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const lKey = localStorage.key(i);
          if (lKey && lKey.startsWith('gvd_homeroom_')) {
            try {
              const hrData = JSON.parse(localStorage.getItem(lKey));
              if (hrData && Array.isArray(hrData.students)) {
                const cleaned = hrData.students.filter(s => !isUnwantedTestStudent(s));
                if (cleaned.length !== hrData.students.length) {
                  hrData.students = cleaned;
                  localStorage.setItem(lKey, JSON.stringify(hrData));
                  IDBStorageService.setItem(lKey, hrData).catch(() => {});
                }
              }
            } catch(e) {}
          }
        }
      } catch(e) {}

      // 2. Initialize or safely update users
      try {
        try { localStorage.removeItem('gvd_deleted_usernames'); } catch (e) {}

        StorageService.syncDeletedUserIdsFromCloud().catch(() => {});
        const deletedUserIds = StorageService.getDeletedUserIds();

        let users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        if (!Array.isArray(users)) users = [];

        // Purge sample legacy accounts co_hoa, thay_nam, bachhat & deleted user accounts
        users = users.filter(u => {
          if (!u || !u.username) return false;
          const uName = String(u.username).trim().toLowerCase();
          const uId = u.id;
          if (uName === 'co_hoa' || uName === 'thay_nam' || uName === 'bachhat' || uId === 'user_bach_hat') return false;
          if (uName === 'phamtham' && u.name === 'Cô Phạm Thị Thanh Thảo') return false;
          if (deletedUserIds.includes(uId) || deletedUserIds.includes(uName)) return false;
          return true;
        });

        INITIAL_USERS.forEach(iu => {
          if (!iu || !iu.username) return;
          const iuName = String(iu.username || '').trim().toLowerCase();
          const iuId = iu.id;
          if (deletedUserIds.includes(iuId) || deletedUserIds.includes(iuName)) return;

          const idx = users.findIndex(u => u && u.username && String(u.username).trim().toLowerCase() === iuName);
          if (idx === -1) {
            users.push(iu);
          } else {
            // Rule #2: Preserved 100% stored user properties; initial seed records MUST NEVER overwrite existing user properties
            users[idx] = { ...iu, ...users[idx] };
            if (iuName === 'philthienhao' || iu.id === 'user_admin') {
              users[idx].role = 'admin';
            }
          }
        });
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        // Asynchronously restore any accounts saved in IndexedDB back into LocalStorage if missing (excluding deleted)
        IDBStorageService.getAllUsers().then(idbUsers => {
          if (Array.isArray(idbUsers) && idbUsers.length > 0) {
            let currentUsers = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
            if (!Array.isArray(currentUsers)) currentUsers = [];
            let updated = false;
            idbUsers.forEach(iu => {
              if (iu && iu.username) {
                const uName = String(iu.username).trim().toLowerCase();
                const iuId = iu.id;
                if (uName === 'co_hoa' || uName === 'thay_nam') return;
                if (uName === 'phamtham' && iu.name === 'Cô Phạm Thị Thanh Thảo') return;
                if (deletedUserIds.includes(iuId) || deletedUserIds.includes(uName)) return;

                const exists = currentUsers.some(u => u && u.username && String(u.username).trim().toLowerCase() === uName);
                if (!exists) {
                  currentUsers.push(iu);
                  updated = true;
                }
              }
            });
            if (updated) {
              localStorage.setItem(USERS_KEY, JSON.stringify(currentUsers));
            }
          }
        }).catch(() => {});

        // Asynchronously pull Cloud Users to cache locally for instant cross-device access (excluding deleted)
        CloudStorageService.getCloudUsers().then(cloudUsers => {
          if (Array.isArray(cloudUsers) && cloudUsers.length > 0) {
            let currentUsers = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
            if (!Array.isArray(currentUsers)) currentUsers = [];
            let updated = false;
            cloudUsers.forEach(cu => {
              if (cu && cu.username) {
                const uName = String(cu.username).trim().toLowerCase();
                const cuId = cu.id;
                if (deletedUserIds.includes(cuId) || deletedUserIds.includes(uName)) return;

                const idx = currentUsers.findIndex(u => u && u.username && String(u.username).trim().toLowerCase() === uName);
                if (idx === -1) {
                  currentUsers.push(cu);
                  updated = true;
                } else {
                  const existing = currentUsers[idx];
                  const existingTime = existing.updatedAt ? new Date(existing.updatedAt).getTime() : 0;
                  const cloudTime = cu.updatedAt ? new Date(cu.updatedAt).getTime() : 0;
                  // Only update from cloud if cloud data has a strictly newer timestamp
                  if (cloudTime > existingTime) {
                    currentUsers[idx] = { ...existing, ...cu };
                    updated = true;
                  }
                }
              }
            });
            if (updated) {
              localStorage.setItem(USERS_KEY, JSON.stringify(currentUsers));
              IDBStorageService.clearAndSaveAllUsers(currentUsers).catch(() => {});
            }
          }
        }).catch(() => {});

        // Seed dedicated Google Users store with INITIAL_GOOGLE_USERS if empty
        try {
          let storedGUsers = JSON.parse(localStorage.getItem(GOOGLE_USERS_KEY) || '[]');
          if (!Array.isArray(storedGUsers)) storedGUsers = [];
          let gUpdated = false;
          INITIAL_GOOGLE_USERS.forEach(igu => {
            const key = String(igu.email || igu.username).trim().toLowerCase();
            if (!storedGUsers.some(u => u && String(u.email || u.username).trim().toLowerCase() === key)) {
              storedGUsers.push(igu);
              gUpdated = true;
            }
          });
          if (gUpdated || !localStorage.getItem(GOOGLE_USERS_KEY)) {
            localStorage.setItem(GOOGLE_USERS_KEY, JSON.stringify(storedGUsers));
            IDBStorageService.setItem(GOOGLE_USERS_KEY, storedGUsers).catch(() => {});
          }
        } catch (e) {}

        // Asynchronously pull Google OAuth Users from 24/7 Cloud KV Store
        StorageService.syncGoogleUsersWithCloud().catch(() => {});
      } catch (e) {
        console.warn("StorageService.init users warning:", e);
      }
      
      // 3. Auto-sync missing base games into localStorage without overwriting user edits
      const existingBaseStr = localStorage.getItem(BASE_GAMES_KEY);
      if (!existingBaseStr) {
        try { localStorage.setItem(BASE_GAMES_KEY, JSON.stringify(INITIAL_BASE_GAMES)); } catch (e) {}
      } else {
        try {
          let storedGames = JSON.parse(existingBaseStr);
          // Clean legacy items only
          storedGames = storedGames.filter(g => g && g.id !== 'wheel-quiz' && g.engineType !== 'wheel' && g.id !== 'tug-of-war-game' && g.id !== 'classroom-timer-game' && g.engineType !== 'classroom-timer');
          
          const storedIds = new Set(storedGames.map(g => g.id));
          let updated = false;

          // Add NEW base games or sync system properties for existing base games
          INITIAL_BASE_GAMES.forEach(bg => {
            const idx = storedGames.findIndex(g => g && g.id === bg.id);
            if (idx === -1) {
              storedGames.push(bg);
              updated = true;
            } else {
              const existing = storedGames[idx];
              if (
                existing.category !== bg.category ||
                existing.isStudentPicker !== bg.isStudentPicker ||
                existing.title !== bg.title ||
                existing.description !== bg.description ||
                existing.engineType !== bg.engineType
              ) {
                storedGames[idx] = { ...existing, ...bg };
                updated = true;
              }
            }
          });

          // Reset all dummy playsCount numbers to 0 & update system game categories
          storedGames.forEach(g => {
            if (!g || typeof g !== 'object') return;
            const isPicker = g.isStudentPicker || 
                             ['duck-race', 'turtle-race', 'marble-race', 'claw-machine', 'student-group-divider', 'astronaut-explorer', 'magic-hat', 'magic-grimoire'].includes(g.engineType) || 
                             ['duck-race-quiz', 'turtle-race-quiz', 'marble-race-quiz', 'claw-machine-quiz', 'student-group-divider-quiz', 'astronaut-quiz', 'magic-hat-quiz', 'magic-grimoire-quiz'].includes(g.id);
            if (isPicker) {
              if (g.category !== 'Gọi tên và chia nhóm' || !g.isStudentPicker) {
                g.category = 'Gọi tên và chia nhóm';
                g.isStudentPicker = true;
                updated = true;
              }
            }

            const isTool = g.isClassroomTool || 
                           g.engineType === 'classroom-timer' || 
                           g.id === 'classroom-timer-game';
            if (isTool) {
              if (g.category !== 'Công cụ Lớp học' || !g.isClassroomTool) {
                g.category = 'Công cụ Lớp học';
                g.isClassroomTool = true;
                updated = true;
              }
            }

            if (g.id === 'indoor-pe-dance-game' || g.engineType === 'indoor-pe-dance') {
              if (g.title !== 'Thử thách thể dục') {
                g.title = 'Thử thách thể dục';
                updated = true;
              }
            }
            if (typeof g.playsCount !== 'number' || g.playsCount < 100) {
              g.playsCount = getRealisticPlayCount(g);
              updated = true;
            }
          });

          storedGames = sortGamesAlphabetically(storedGames);
          localStorage.setItem(BASE_GAMES_KEY, JSON.stringify(storedGames));
        } catch (e) {
          try { localStorage.setItem(BASE_GAMES_KEY, JSON.stringify(INITIAL_BASE_GAMES)); } catch (e2) {}
        }
      }

      // 4. Safely initialize saved games key without overwriting & respecting deleted game blacklist
      const currentUserIdForInit = StorageService.getEffectiveUserId();
      const deletedIdsForInit = StorageService.getDeletedGameIds(currentUserIdForInit);

      if (!localStorage.getItem(SAVED_GAMES_KEY)) {
        const filteredInitial = INITIAL_SAVED_GAMES.filter(g => !deletedIdsForInit.includes(g.id));
        try {
          localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(filteredInitial));
        } catch (e) {}
        if (!runtimeSavedGamesCache) runtimeSavedGamesCache = [...filteredInitial];
      } else {
        try {
          let saved = JSON.parse(localStorage.getItem(SAVED_GAMES_KEY));
          if (Array.isArray(saved)) {
            let updated = false;
            INITIAL_SAVED_GAMES.forEach(ig => {
              if (!saved.some(g => g.id === ig.id) && !deletedIdsForInit.includes(ig.id)) {
                saved.push(ig);
                updated = true;
              }
            });
            saved.forEach(g => {
              if (g.engineType === 'indoor-pe-dance' || g.id === 'saved_sample_indoor_pe') {
                if (g.title !== 'Thử thách thể dục') {
                  g.title = 'Thử thách thể dục';
                  g.lessonTitle = 'Thử thách thể dục';
                  updated = true;
                }
              }
            });
            saved = saved.filter(g => g && typeof g === 'object' && (g.title || g.lessonTitle || g.name || g.id) && !deletedIdsForInit.includes(g.id) && g.id !== 'saved_sample_classroom_timer' && g.baseGameId !== 'classroom-timer-game' && g.engineType !== 'classroom-timer');
            if (updated) {
              try {
                localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(saved));
              } catch (e) {}
            }
            runtimeSavedGamesCache = saved;
          }
        } catch (e) {}
      }
      if (!Array.isArray(runtimeSavedGamesCache)) {
        const filteredInitial = INITIAL_SAVED_GAMES.filter(g => !deletedIdsForInit.includes(g.id));
        runtimeSavedGamesCache = [...filteredInitial];
      } else {
        runtimeSavedGamesCache = runtimeSavedGamesCache.filter(g => g && !deletedIdsForInit.includes(g.id));
      }

      // 5. Asynchronously restore games from IndexedDB into memory and LocalStorage if missing
      IDBStorageService.getAllGames().then(idbGames => {
        if (Array.isArray(idbGames) && idbGames.length > 0) {
          if (!Array.isArray(runtimeSavedGamesCache)) runtimeSavedGamesCache = [];
          let updatedCache = false;
          idbGames.forEach(idbG => {
            if (idbG && idbG.id && (idbG.id === 'classroom-timer-game' || idbG.engineType === 'classroom-timer' || idbG.baseGameId === 'classroom-timer-game' || idbG.id === 'saved_sample_classroom_timer')) {
              IDBStorageService.deleteGame(idbG.id).catch(() => {});
              return;
            }
            if (idbG && idbG.id && !deletedIdsForInit.includes(idbG.id)) {
              const idx = runtimeSavedGamesCache.findIndex(cg => cg.id === idbG.id);
              if (idx >= 0) {
                runtimeSavedGamesCache[idx] = idbG;
              } else {
                runtimeSavedGamesCache.push(idbG);
              }
              updatedCache = true;
            }
          });
          runtimeSavedGamesCache = runtimeSavedGamesCache.filter(g => g && g.id !== 'saved_sample_classroom_timer' && g.baseGameId !== 'classroom-timer-game' && g.engineType !== 'classroom-timer');
          if (updatedCache) {
            try {
              localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(runtimeSavedGamesCache));
            } catch (e) {}
          }
        }
      }).catch(() => {});

      // 6. Purge deprecated sample or global lecture slides cache key
      localStorage.removeItem('custom_lecture_slides');
    } catch (e) {
      console.warn("StorageService.init execution error:", e);
    } finally {
      isStorageInitRunning = false;
      hasSessionInitRun = true;
    }
  },

  // Explicit IndexedDB & Cloud Async Synchronization - returns only current user's games
  syncWithIndexedDB: async (userId) => {
    StorageService.init();
    const effectiveUserId = userId || StorageService.getCurrentUser()?.id || null;
    const deletedIds = StorageService.getDeletedGameIds(effectiveUserId);
    try {
      const idbGames = await IDBStorageService.getAllGames();
      if (Array.isArray(idbGames) && idbGames.length > 0) {
        if (!Array.isArray(runtimeSavedGamesCache)) runtimeSavedGamesCache = [];
        let updated = false;
        idbGames.forEach(idbG => {
          if (idbG && idbG.id && (idbG.id === 'classroom-timer-game' || idbG.engineType === 'classroom-timer' || idbG.baseGameId === 'classroom-timer-game' || idbG.id === 'saved_sample_classroom_timer')) {
            IDBStorageService.deleteGame(idbG.id).catch(() => {});
            return;
          }
          if (idbG && idbG.id && !deletedIds.includes(idbG.id)) {
            const existingIdx = runtimeSavedGamesCache.findIndex(cg => cg.id === idbG.id);
            if (existingIdx >= 0) {
              runtimeSavedGamesCache[existingIdx] = idbG;
            } else {
              runtimeSavedGamesCache.push(idbG);
            }
            updated = true;
          }
        });
        runtimeSavedGamesCache = runtimeSavedGamesCache.filter(g => g && g.id !== 'saved_sample_classroom_timer' && g.baseGameId !== 'classroom-timer-game' && g.engineType !== 'classroom-timer');
        if (updated) {
          try {
            localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(runtimeSavedGamesCache));
          } catch (e) {}
        }
      }
    } catch (e) {
      console.warn("StorageService.syncWithIndexedDB error:", e);
    }

    if (effectiveUserId) {
      // Sync SKL Web Links from IDB to LocalStorage if missing in LocalStorage
      try {
        const webLinksKey = `gvd_user_web_links_${effectiveUserId}`;
        const idbWebLinks = await IDBStorageService.getItem(webLinksKey);
        if (Array.isArray(idbWebLinks) && idbWebLinks.length > 0) {
          const localStr = localStorage.getItem(webLinksKey);
          if (!localStr) {
            localStorage.setItem(webLinksKey, JSON.stringify(idbWebLinks));
          }
        }
      } catch (e) {}

      // NON-BLOCKING: run cloud sync in background so UI returns in 10ms!
      setTimeout(() => {
        StorageService.syncAllUserDataFromCloud(effectiveUserId).then(() => {
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('gvd_cloud_data_synced', { detail: { userId: effectiveUserId } }));
          }
        }).catch(() => {});
      }, 50);
    }

    // CRITICAL: Return immediately from fast local storage!
    return StorageService.getTeacherSavedGames(effectiveUserId);
  },

  // Cross-Device Universal Cloud Data Synchronization Engine
  syncAllUserDataFromCloud: async (userId, force = false) => {
    if (!userId) return false;
    const now = Date.now();
    if (!force && (isCloudSyncRunning || now - lastCloudSyncTime < 10000)) {
      return false; // Skip redundant rapid sync to avoid network congestion
    }
    isCloudSyncRunning = true;
    lastCloudSyncTime = now;
    try {
      // Concurrently query all 6 cloud data sets in parallel for instant response time
      const [
        cloudDeletedIdsRes,
        cloudGamesRes,
        cloudHomeroomRes,
        cloudSlidesRes,
        cloudFoldersRes,
        cloudWebLinksRes
      ] = await Promise.allSettled([
        CloudStorageService.getUserPrivateCloudData(userId, 'deleted_game_ids'),
        CloudStorageService.getUserPrivateCloudData(userId, 'saved_games'),
        CloudStorageService.getUserPrivateCloudData(userId, 'homeroom'),
        CloudStorageService.getUserPrivateCloudData(userId, 'slides'),
        CloudStorageService.getUserPrivateCloudData(userId, 'grade_folders'),
        CloudStorageService.getUserPrivateCloudData(userId, 'web_links')
      ]);

      // 0. Deleted Game IDs Sync
      const cloudDeletedIds = cloudDeletedIdsRes.status === 'fulfilled' ? cloudDeletedIdsRes.value : null;
      if (Array.isArray(cloudDeletedIds) && cloudDeletedIds.length > 0) {
        cloudDeletedIds.forEach(id => StorageService.addDeletedGameId(userId, id));
      }
      const deletedIds = StorageService.getDeletedGameIds(userId);

      // 1. Saved Games
      const cloudGames = cloudGamesRes.status === 'fulfilled' ? cloudGamesRes.value : null;
      if (Array.isArray(cloudGames) && cloudGames.length > 0) {
        if (!Array.isArray(runtimeSavedGamesCache)) runtimeSavedGamesCache = [];
        let updated = false;
        cloudGames.forEach(cg => {
          if (cg && cg.id && !deletedIds.includes(cg.id)) {
            const idx = runtimeSavedGamesCache.findIndex(rg => rg.id === cg.id);
            if (idx >= 0) {
              const localG = runtimeSavedGamesCache[idx];
              if (!localG.updatedAt || (cg.updatedAt && cg.updatedAt >= localG.updatedAt)) {
                runtimeSavedGamesCache[idx] = cg;
                updated = true;
              }
            } else {
              runtimeSavedGamesCache.push(cg);
              updated = true;
            }
          }
        });
        runtimeSavedGamesCache = runtimeSavedGamesCache.filter(g => g && !deletedIds.includes(g.id));
        if (updated) {
          try {
            localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(runtimeSavedGamesCache));
            IDBStorageService.saveAllGames(runtimeSavedGamesCache).catch(() => {});
          } catch (e) {}
        }
      }

      // 2. Homeroom Class
      const cloudHomeroom = cloudHomeroomRes.status === 'fulfilled' ? cloudHomeroomRes.value : null;
      if (cloudHomeroom && typeof cloudHomeroom === 'object' && Array.isArray(cloudHomeroom.students) && cloudHomeroom.isCustomized) {
        // Always sanitize unwanted test students
        cloudHomeroom.students = cloudHomeroom.students.filter(s => !isUnwantedTestStudent(s));
        const key = `gvd_homeroom_${userId}`;
        const localStr = localStorage.getItem(key);
        let shouldApplyCloud = true;
        if (localStr) {
          try {
            const localH = JSON.parse(localStr);
            if (localH && Array.isArray(localH.students)) {
              const cleanedLocal = localH.students.filter(s => !isUnwantedTestStudent(s));
              if (cleanedLocal.length !== localH.students.length) {
                localH.students = cleanedLocal;
                localStorage.setItem(key, JSON.stringify(localH));
                IDBStorageService.setItem(key, localH).catch(() => {});
              }
            }
            if (localH && localH.isCustomized && Array.isArray(localH.students)) {
              const cloudTime = new Date(cloudHomeroom.updatedAt || cloudHomeroom.createdAt || 0).getTime();
              const localTime = new Date(localH.updatedAt || localH.createdAt || 0).getTime();
              if (localTime > cloudTime) {
                shouldApplyCloud = false;
              }
            }
          } catch (e) {}
        }
        if (shouldApplyCloud) {
          try {
            localStorage.setItem(key, JSON.stringify(cloudHomeroom));
            IDBStorageService.setItem(key, cloudHomeroom).catch(() => {});
          } catch (e) {}
        }
      }

      // 3. Lecture Slides
      const cloudSlides = cloudSlidesRes.status === 'fulfilled' ? cloudSlidesRes.value : null;
      if (Array.isArray(cloudSlides) && cloudSlides.length > 0) {
        const key = `gvd_user_slides_${userId}`;
        const localStr = localStorage.getItem(key);
        let localCount = 0;
        if (localStr) {
          try { localCount = (JSON.parse(localStr) || []).length; } catch (e) {}
        }
        if (cloudSlides.length >= localCount) {
          try {
            localStorage.setItem(key, JSON.stringify(cloudSlides));
            IDBStorageService.setItem(key, cloudSlides).catch(() => {});
          } catch (e) {}
        }
      }

      // 4. Grade Drive Folders
      const cloudFolders = cloudFoldersRes.status === 'fulfilled' ? cloudFoldersRes.value : null;
      if (Array.isArray(cloudFolders) && cloudFolders.length > 0) {
        const key = `gvd_user_grade_folders_${userId}`;
        const localStr = localStorage.getItem(key);
        let localCount = 0;
        if (localStr) {
          try { localCount = (JSON.parse(localStr) || []).length; } catch (e) {}
        }
        if (cloudFolders.length >= localCount) {
          try {
            localStorage.setItem(key, JSON.stringify(cloudFolders));
            IDBStorageService.setItem(key, cloudFolders).catch(() => {});
          } catch (e) {}
        }
      }

      // 5. SKL Web Links
      const cloudWebLinks = cloudWebLinksRes.status === 'fulfilled' ? cloudWebLinksRes.value : null;
      if (Array.isArray(cloudWebLinks) && cloudWebLinks.length > 0) {
        const key = `gvd_user_web_links_${userId}`;
        const localStr = localStorage.getItem(key);
        let localCount = 0;
        if (localStr) {
          try { localCount = (JSON.parse(localStr) || []).length; } catch (e) {}
        }
        if (cloudWebLinks.length >= localCount) {
          try {
            localStorage.setItem(key, JSON.stringify(cloudWebLinks));
            IDBStorageService.setItem(key, cloudWebLinks).catch(() => {});
          } catch (e) {}
        }
      }

      return true;
    } catch (e) {
      console.warn("syncAllUserDataFromCloud error:", e);
      return false;
    } finally {
      isCloudSyncRunning = false;
    }
  },

  // Authenticate User - Safe String & Strict Password Validation against active user database
  authenticateUser: (username, password) => {
    StorageService.init();
    const cleanUser = username ? String(username).trim().toLowerCase() : '';
    const cleanPass = password !== undefined && password !== null ? String(password).trim() : '';

    if (!cleanUser || !cleanPass) return null;

    const deletedUserIds = StorageService.getDeletedUserIds();
    if (deletedUserIds.includes(cleanUser)) return null;

    const normalizeKey = (str) => {
      if (!str) return '';
      return String(str)
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/\s+/g, '');
    };

    const targetNorm = normalizeKey(cleanUser);

    // Active Users Check (LocalStorage & IndexedDB synced users containing preserved custom passwords)
    const users = StorageService.getUsers();
    let found = users.find(u => {
      if (!u || !u.username) return false;
      const uName = String(u.username).trim().toLowerCase();
      const uId = u.id ? String(u.id).trim().toLowerCase() : '';
      if (deletedUserIds.includes(uId) || deletedUserIds.includes(uName)) return false;

      const uNormName = normalizeKey(u.username);
      const uNormFullName = normalizeKey(u.name);

      const usernameMatches = uName === cleanUser || uNormName === targetNorm || (uNormFullName && uNormFullName === targetNorm);
      if (!usernameMatches) return false;

      const uPass = u.password !== undefined && u.password !== null ? String(u.password).trim() : '';
      
      // Strict password check against stored active user record
      return uPass === cleanPass;
    });

    if (found && (found.username === 'philthienhao' || found.id === 'user_admin')) {
      found.role = 'admin';
    }

    return found || null;
  },

  // Authenticate User Async (Checks local first, then queries Cloud Storage for newly created remote accounts)
  authenticateUserAsync: async (username, password) => {
    const cleanUser = username ? String(username).trim().toLowerCase() : '';
    const deletedUserIds = StorageService.getDeletedUserIds();
    if (deletedUserIds.includes(cleanUser)) return null;

    const localUser = StorageService.authenticateUser(username, password);
    if (localUser) {
      if (localUser.username === 'philthienhao' || localUser.id === 'user_admin') {
        localUser.role = 'admin';
      }
      return localUser;
    }

    // Check Cloud Database for cross-device newly created accounts
    try {
      const cloudUser = await CloudStorageService.authenticateCloudUser(username, password);
      if (cloudUser) {
        const cuId = cloudUser.id;
        const cuName = String(cloudUser.username).trim().toLowerCase();
        if (deletedUserIds.includes(cuId) || deletedUserIds.includes(cuName)) return null;

        if (cloudUser.username === 'philthienhao' || cloudUser.id === 'user_admin') {
          cloudUser.role = 'admin';
        }
        return cloudUser;
      }
    } catch (e) {}

    return null;
  },

  logoutUser: () => {
    try {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ isLoggedIn: false, loggedOut: true }));
    } catch (e) {}
  },

  // Current User
  getCurrentUser: () => {
    StorageService.init();
    try {
      const userStr = localStorage.getItem(CURRENT_USER_KEY);
      if (userStr) {
        const user = JSON.parse(userStr);
        if (user && user.isLoggedIn) {
          const deletedUserIds = StorageService.getDeletedUserIds();
          const cleanUname = user.username ? String(user.username).trim().toLowerCase() : '';
          if (deletedUserIds.includes(user.id) || deletedUserIds.includes(cleanUname)) {
            localStorage.removeItem(CURRENT_USER_KEY);
            return null;
          }
          if (user.username === 'philthienhao' || user.id === 'user_admin') {
            user.role = 'admin';
          }
          return user;
        }
        if (user && (user.isLoggedIn === false || user.loggedOut)) return null;
      }
    } catch (e) {}

    return null;
  },

  setCurrentUser: (user) => {
    if (user && (user.username === 'philthienhao' || user.id === 'user_admin')) {
      user.role = 'admin';
    }
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    if (user && user.isLoggedIn) {
      IDBStorageService.setItem(CURRENT_USER_KEY, user).catch(() => {});
    }
  },

  // Persistent Deleted Users Blacklist Management (Zero Resurrect & Safe Account Recreation Invariants)
  syncDeletedUserIdsFromCloud: async () => {
    try {
      const cloudDeleted = await CloudStorageService.getUserPrivateCloudData('system_admin', 'deleted_user_ids');
      if (Array.isArray(cloudDeleted) && cloudDeleted.length > 0) {
        let localDeleted = StorageService.getDeletedUserIds();
        let updated = false;
        cloudDeleted.forEach(id => {
          if (id && !localDeleted.includes(id)) {
            localDeleted.push(id);
            updated = true;
          }
        });
        if (updated) {
          localStorage.setItem('gvd_deleted_user_ids', JSON.stringify(localDeleted));
          IDBStorageService.setItem('gvd_deleted_user_ids', localDeleted).catch(() => {});
          
          let users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
          if (Array.isArray(users)) {
            const filteredUsers = users.filter(u => {
              if (!u || !u.username) return false;
              const uId = u.id;
              const uName = String(u.username).trim().toLowerCase();
              return !localDeleted.includes(uId) && !localDeleted.includes(uName);
            });
            localStorage.setItem(USERS_KEY, JSON.stringify(filteredUsers));
            IDBStorageService.clearAndSaveAllUsers(filteredUsers).catch(() => {});
          }

          const currStr = localStorage.getItem(CURRENT_USER_KEY);
          if (currStr) {
            try {
              const curr = JSON.parse(currStr);
              if (curr && curr.username) {
                const cUname = String(curr.username).trim().toLowerCase();
                if (localDeleted.includes(curr.id) || localDeleted.includes(cUname)) {
                  localStorage.removeItem(CURRENT_USER_KEY);
                }
              }
            } catch (e) {}
          }
        }
      }
    } catch (e) {}
  },

  getDeletedUserIds: () => {
    let deleted = [];
    try {
      deleted = JSON.parse(localStorage.getItem('gvd_deleted_user_ids') || '[]');
      if (!Array.isArray(deleted)) deleted = [];
    } catch (e) {
      deleted = [];
    }
    if (!deleted.includes('user_bach_hat')) deleted.push('user_bach_hat');
    if (!deleted.includes('bachhat')) deleted.push('bachhat');
    return deleted;
  },

  addDeletedUserId: (userId, username) => {
    const deleted = StorageService.getDeletedUserIds();
    let updated = false;

    if (userId && !deleted.includes(userId)) {
      deleted.push(userId);
      updated = true;
    }
    if (username) {
      const cleanUname = String(username).trim().toLowerCase();
      if (cleanUname && !deleted.includes(cleanUname)) {
        deleted.push(cleanUname);
        updated = true;
      }
    }

    if (updated) {
      try {
        localStorage.setItem('gvd_deleted_user_ids', JSON.stringify(deleted));
      } catch (e) {}
      IDBStorageService.setItem('gvd_deleted_user_ids', deleted).catch(() => {});
      CloudStorageService.saveUserPrivateCloudData('system_admin', 'deleted_user_ids', deleted).catch(() => {});
    }
  },

  removeDeletedUserId: (usernameOrId) => {
    if (!usernameOrId) return;
    const cleanTarget = String(usernameOrId).trim().toLowerCase();
    let deleted = StorageService.getDeletedUserIds();
    const initialLen = deleted.length;

    deleted = deleted.filter(item => {
      if (!item) return false;
      const cleanItem = String(item).trim().toLowerCase();
      return cleanItem !== cleanTarget && item !== usernameOrId;
    });

    if (deleted.length !== initialLen) {
      try {
        localStorage.setItem('gvd_deleted_user_ids', JSON.stringify(deleted));
      } catch (e) {}
      IDBStorageService.setItem('gvd_deleted_user_ids', deleted).catch(() => {});
      CloudStorageService.saveUserPrivateCloudData('system_admin', 'deleted_user_ids', deleted).catch(() => {});
    }
  },

  // Users Management
  getUsers: () => {
    StorageService.init();
    const deletedUserIds = StorageService.getDeletedUserIds();
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    return users
      .filter(u => {
        if (!u || !u.username) return false;
        const uId = u.id;
        const uName = String(u.username).trim().toLowerCase();
        if (deletedUserIds.includes(uId) || deletedUserIds.includes(uName)) return false;
        return true;
      })
      .map(u => {
        if (u && (u.username === 'philthienhao' || u.id === 'user_admin')) {
          return { ...u, role: 'admin' };
        }
        return u;
      });
  },

  createUser: (userData) => {
    const cleanUname = userData.username ? String(userData.username).trim().toLowerCase() : '';
    const cleanPass = userData.password !== undefined && userData.password !== null ? String(userData.password).trim() : '';

    if (cleanUname) {
      StorageService.removeDeletedUserId(cleanUname);
    }

    const users = StorageService.getUsers();

    const newUser = {
      id: `user_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      role: 'teacher',
      ...userData,
      username: cleanUname,
      password: cleanPass
    };

    // Remove any previous account with same username
    const updatedUsers = users.filter(u => !u.username || String(u.username).trim().toLowerCase() !== cleanUname);
    updatedUsers.push(newUser);

    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
    IDBStorageService.clearAndSaveAllUsers(updatedUsers).catch(() => {});
    CloudStorageService.createOrUpdateCloudUser(newUser).catch(() => {});
    return newUser;
  },

  updateUser: (userId, updatedData) => {
    let users = StorageService.getUsers();
    let updatedUser = null;
    const cleanId = String(userId).trim().toLowerCase();

    users = users.map(u => {
      if (!u) return u;
      const uId = u.id ? String(u.id).trim().toLowerCase() : '';
      const uName = u.username ? String(u.username).trim().toLowerCase() : '';
      const uEmail = u.email ? String(u.email).trim().toLowerCase() : '';

      if (uId === cleanId || uName === cleanId || uEmail === cleanId) {
        const merged = { ...u, ...updatedData, updatedAt: new Date().toISOString() };
        if (merged.username) merged.username = String(merged.username).trim().toLowerCase();
        if (merged.password !== undefined && merged.password !== null) merged.password = String(merged.password).trim();
        updatedUser = merged;
        return merged;
      }
      return u;
    });

    if (!updatedUser) {
      let gUsers = [];
      try {
        gUsers = JSON.parse(localStorage.getItem(GOOGLE_USERS_KEY) || '[]');
      } catch (e) {}
      const allG = [...INITIAL_GOOGLE_USERS, ...(Array.isArray(gUsers) ? gUsers : [])];
      const foundG = allG.find(gu => {
        if (!gu) return false;
        const guId = gu.id ? String(gu.id).trim().toLowerCase() : '';
        const guName = gu.username ? String(gu.username).trim().toLowerCase() : '';
        const guEmail = gu.email ? String(gu.email).trim().toLowerCase() : '';
        return guId === cleanId || guName === cleanId || guEmail === cleanId;
      });

      if (foundG) {
        const mergedG = { ...foundG, ...updatedData, updatedAt: new Date().toISOString() };
        updatedUser = mergedG;
        users.push(mergedG);
      }
    }

    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    IDBStorageService.clearAndSaveAllUsers(users).catch(() => {});

    if (updatedUser) {
      CloudStorageService.createOrUpdateCloudUser(updatedUser).catch(() => {});

      // Synchronize active user session if current user changed password or info
      const curr = StorageService.getCurrentUser();
      if (curr && (curr.id === updatedUser.id || (curr.username && String(curr.username).trim().toLowerCase() === updatedUser.username))) {
        const newCurr = { ...curr, ...updatedUser };
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newCurr));
        IDBStorageService.setItem(CURRENT_USER_KEY, newCurr).catch(() => {});
      }

      // Also update dedicated Google Users store if this is a Google user
      if (StorageService.isGoogleUser(updatedUser)) {
        try {
          let gUsers = JSON.parse(localStorage.getItem(GOOGLE_USERS_KEY) || '[]');
          if (Array.isArray(gUsers)) {
            const gIdx = gUsers.findIndex(gu => {
              if (!gu) return false;
              const guId = gu.id ? String(gu.id).trim().toLowerCase() : '';
              const guName = gu.username ? String(gu.username).trim().toLowerCase() : '';
              const guEmail = gu.email ? String(gu.email).trim().toLowerCase() : '';
              return guId === cleanId || guName === cleanId || guEmail === cleanId;
            });
            if (gIdx !== -1) {
              gUsers[gIdx] = { ...gUsers[gIdx], ...updatedUser };
            } else {
              gUsers.push(updatedUser);
            }
            localStorage.setItem(GOOGLE_USERS_KEY, JSON.stringify(gUsers));
            IDBStorageService.setItem(GOOGLE_USERS_KEY, gUsers).catch(() => {});
          }
        } catch (e) {}
      }
    }

    return updatedUser;
  },

  deleteUser: (userId) => {
    let users = StorageService.getUsers();
    const cleanId = String(userId).trim().toLowerCase();

    const targetUser = users.find(u => u.id === userId || (u.username && u.username.trim().toLowerCase() === cleanId) || (u.email && u.email.trim().toLowerCase() === cleanId));

    if (targetUser && (targetUser.role === 'admin' || targetUser.username === 'philthienhao' || targetUser.id === 'user_admin')) {
      console.warn("Cannot delete system admin account");
      return;
    }

    const targetUsername = targetUser?.username ? String(targetUser.username).trim().toLowerCase() : cleanId;
    const targetId = targetUser?.id || userId;

    // Record deletion in deleted users blacklist across LocalStorage, IDB, Cloud
    StorageService.addDeletedUserId(targetId, targetUsername);

    users = users.filter(u => 
      u.id !== targetId && 
      u.username !== targetUsername && 
      (!u.username || u.username.trim().toLowerCase() !== cleanId)
    );

    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    IDBStorageService.clearAndSaveAllUsers(users).catch(() => {});
    if (targetUser) {
      CloudStorageService.deleteCloudUser(targetId, targetUsername).catch(() => {});
    }

    // Also remove from dedicated Google Users store
    try {
      let gUsers = JSON.parse(localStorage.getItem(GOOGLE_USERS_KEY) || '[]');
      if (Array.isArray(gUsers)) {
        gUsers = gUsers.filter(u => u && u.id !== targetId && u.username !== targetUsername && String(u.email || '').trim().toLowerCase() !== targetUsername);
        localStorage.setItem(GOOGLE_USERS_KEY, JSON.stringify(gUsers));
        IDBStorageService.setItem(GOOGLE_USERS_KEY, gUsers).catch(() => {});
      }
    } catch (e) {}
    StorageService.broadcastGoogleUsersToCloud().catch(() => {});

    // Clear session if current user was deleted
    const curr = StorageService.getCurrentUser();
    if (curr && (curr.id === targetId || curr.username === targetUsername)) {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  },

  // --- Google OAuth (Gmail) & 1-Time Trial Access Management Engine ---
  authenticateOrRegisterGoogleUser: async (googleProfile) => {
    if (!googleProfile || !googleProfile.email) return null;

    const cleanEmail = String(googleProfile.email).trim().toLowerCase();
    const cleanName = (googleProfile.name || cleanEmail.split('@')[0] || 'Giáo Viên').trim();
    const avatar = googleProfile.picture || '';

    // Un-blacklist this email if it was previously deleted
    StorageService.removeDeletedUserId(cleanEmail);

    let users = StorageService.getUsers();
    let targetUser = users.find(u => {
      if (!u) return false;
      const uEmail = u.email ? String(u.email).trim().toLowerCase() : '';
      const uName = u.username ? String(u.username).trim().toLowerCase() : '';
      return uEmail === cleanEmail || uName === cleanEmail;
    });

    if (targetUser) {
      // Existing user: preserve trial status, accessTier, and existing permissions
      const updated = {
        ...targetUser,
        name: targetUser.name || cleanName,
        avatar: targetUser.avatar || avatar,
        email: cleanEmail,
        authProvider: 'google',
        lastLoginAt: new Date().toISOString()
      };
      targetUser = StorageService.updateUser(targetUser.id, updated);
    } else {
      // New user: grant 1-time Trial (Dùng thử 1 lần duy nhất cho toàn bộ hệ thống)
      const newUser = {
        id: `user_google_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        username: cleanEmail,
        email: cleanEmail,
        name: cleanName,
        avatar: avatar,
        role: 'teacher',
        subject: 'Giáo viên',
        school: 'Hệ Thống Hỗ Trợ Dạy Và Học',
        authProvider: 'google',
        accessTier: 'trial', // 'trial' (Dùng thử) | 'unlimited' (Không giới hạn)
        status: 'trial',     // 'trial' (Đang dùng thử / Chờ duyệt) | 'trial_expired' (Đã dùng thử) | 'unlimited' (Không giới hạn)
        trialLimit: 1,
        usedFeatures: {},
        totalTrialsUsed: 0,
        paymentStatus: 'unpaid',
        isPaid: false,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      };

      users.push(newUser);
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      IDBStorageService.clearAndSaveAllUsers(users).catch(() => {});
      CloudStorageService.createOrUpdateCloudUser(newUser).catch(() => {});

      // Save to dedicated Google Users store
      try {
        let gUsers = JSON.parse(localStorage.getItem(GOOGLE_USERS_KEY) || '[]');
        if (!Array.isArray(gUsers)) gUsers = [];
        gUsers = gUsers.filter(u => u && String(u.username || u.email || '').trim().toLowerCase() !== cleanEmail);
        gUsers.push(newUser);
        localStorage.setItem(GOOGLE_USERS_KEY, JSON.stringify(gUsers));
        IDBStorageService.setItem(GOOGLE_USERS_KEY, gUsers).catch(() => {});
      } catch (e) {}

      targetUser = newUser;
    }

    // Broadcast Google account list to 24/7 cloud KV for Admin cross-device visibility
    StorageService.broadcastGoogleUsersToCloud().catch(() => {});

    return targetUser;
  },

  isGoogleUser: (user) => {
    if (!user) return false;
    if (user.authProvider === 'google') return true;
    if (user.email && String(user.email).trim().toLowerCase().includes('@')) return true;
    if (user.username && String(user.username).trim().toLowerCase().includes('@')) return true;
    if (user.id && String(user.id).toLowerCase().startsWith('user_google_')) return true;
    return false;
  },

  getFeatureDisplayName: (featureId) => {
    const clean = String(featureId || '').toLowerCase().trim();
    const map = {
      'duck-race': 'Đua Vịt Gọi Tên',
      'turtle-race': 'Đua Rùa Gọi Tên',
      'marble-race': 'Đua Bi Sinh Tử',
      'wheel-of-fortune': 'Vòng Quay May Mắn',
      'millionaire': 'Ai Là Triệu Phú',
      'jeopardy': 'Đấu Trường Jeopardy',
      'heart-reveal-2010': 'Giải Mã Bức Tranh 20/10',
      'heart-puzzle-2010': 'Giải Mã Bức Tranh 20/10',
      'tug-of-war-dual': 'Kéo Co 2 Đội',
      'tower-builder': 'Xây Tháp Tri Thức',
      'car-race': 'Đua Xe Vượt Chướng Ngại Vật',
      'pirate-ship-battle': 'Bắn Tàu Cướp Biển',
      'magic-hat': 'Chiếc Mũ Ma Thuật',
      'claw-machine': 'Gắp Thú Bông Gọi Tên',
      'astronaut-explorer': 'Phi Hành Gia Thám Hiểm',
      'magic-grimoire': 'Cổ Thư Triệu Hồi',
      'student-group-divider': 'Chia Nhóm Học Sinh',
      'indoor-pe-dance': 'Thử Thách Thể Dục AI',
      'bouncing-words': 'Bóng Nảy Tìm Từ',
      'flying-words': 'Bay Qua Từ Khóa',
      'knowledge-train': 'Đoàn Tàu Tri Thức',
      'fruit-ninja': 'Chém Trái Cây Tri Thức',
      'math-sack-race': 'Đua Bao Bố Toán Học',
      'minesweeper': 'Dò Mìn Tri Thức',
      'picture-flip': 'Lật Hình Bí Mật',
      'flashcard': 'Thẻ Ghi Nhớ Flashcard',
      'matching-pairs': 'Nối Cặp Tương Ứng',
      'crossword': 'Giải Ô Chữ Bí Mật',
      'pose-imitation': 'Bắt Chước Dáng Điệu AI',
      'head-tilt': 'Nghiêng Đầu Trả Lời AI',
      'mario-race': 'Đua Xe Nấm Mario',
      'mystery-box': 'Chiếc Hộp Bí Mật',
      'timer': 'Đồng Hồ Bấm Giờ Lớp Học',
      'classroom-timer': 'Đồng Hồ Bấm Giờ Lớp Học',
      'call-student': 'Gọi Tên & Chia Nhóm Học Sinh',
      'geo-experiments': 'Mô Hình Mô Phỏng 3D Địa Lí',
      'virtual-lab': 'Mô Phỏng Thí Nghiệm KHTN',
      'lecture-slides': 'Slide Bài Giảng',
      'textbook-download': 'Đọc & Tải Sách Giáo Khoa',
      'parent-meeting': 'Hỗ Trợ Họp Phụ Huynh',
      'homeroom': 'Lớp Chủ Nhiệm',
      'skl-web-links': 'Kho Địa Chỉ Web Giáo Viên',
      // Sub-features across major categories (1-time trial per sub-feature)
      'homeroom:create-class': 'Tạo & Quản Lý Lớp Chủ Nhiệm',
      'textbook:reader': 'Đọc Sách Giáo Khoa Trực Tuyến',
      'textbook:download': 'Tải Sách Giáo Khoa File Gốc (.pdf)',
      'lecture-slides:view': 'Trình Chiếu Slide Bài Giảng',
      'lecture-slides:download': 'Tải Slide Bài Giảng',
      'lecture-slides:add': 'Thêm Slide Bài Giảng Mới',
      'parent-meeting:silhouette': 'Trò Chơi Đoán Bóng Tìm Con',
      'parent-meeting:letter': 'Gửi Lời Yêu Thương Cho Con',
      'parent-meeting:honors': 'Bảng Vinh Danh Nề Nếp',
      'parent-meeting:slides': 'Slide Trình Chiếu Họp Phụ Huynh',
      'skl-web-links:add': 'Thêm Địa Chỉ Web Giáo Viên',
      'geo_solar_system': 'Mô Hình 3D Hệ Mặt Trời',
      'geo_earth_sun_moon': 'Mô Hình 3D Trái Đất - Mặt Trời - Mặt Trăng',
      'geo_plate_tectonics': 'Mô Hình 3D Kiến Tạo Mảng',
      'geo_volcano': 'Mô Hình 3D Núi Lửa',
      'geo_earthquake': 'Mô Hình 3D Động Đất',
      'geo_water_cycle': 'Mô Hình 3D Vòng Tuần Hoàn Nước',
      'geo_earth_structure': 'Mô Hình 3D Cấu Trúc Trái Đất',
      'geo_glacial_river': 'Mô Hình 3D Sông Băng'
    };
    return map[clean] || featureId || 'Trò chơi / Tính năng';
  },

  normalizeGoogleUser: (user) => {
    if (!user) return user;
    if (!StorageService.isGoogleUser(user)) return user;

    const email = String(user.email || user.username || '').trim().toLowerCase();
    const isUnlimited = user.accessTier === 'unlimited' || user.status === 'unlimited' || user.isPaid === true || user.paymentStatus === 'paid';
    const usedFeatures = (user.usedFeatures && typeof user.usedFeatures === 'object') ? user.usedFeatures : {};
    const totalTrials = Object.values(usedFeatures).reduce((sum, v) => sum + (Number(v) || 0), Number(user.totalTrialsUsed) || 0);
    const status = isUnlimited ? 'unlimited' : 'trial';

    return {
      ...user,
      authProvider: 'google',
      email: email,
      username: user.username || email,
      role: user.role || 'teacher',
      subject: user.subject || 'Giáo viên',
      school: user.school || 'Hệ Thống Hỗ Trợ Dạy Và Học',
      accessTier: isUnlimited ? 'unlimited' : 'trial',
      status: status,
      trialLimit: 1, // 1 use per specific feature/game
      totalTrialsUsed: totalTrials,
      paymentStatus: isUnlimited ? 'paid' : (user.paymentStatus || 'unpaid'),
      isPaid: isUnlimited,
      usedFeatures: usedFeatures
    };
  },

  getGoogleUsers: () => {
    StorageService.init();
    const deletedUserIds = StorageService.getDeletedUserIds();
    let googleList = [];
    try {
      googleList = JSON.parse(localStorage.getItem(GOOGLE_USERS_KEY) || '[]');
      if (!Array.isArray(googleList)) googleList = [];
    } catch (e) {
      googleList = [];
    }

    const allUsers = StorageService.getUsers();
    const fromAllUsers = allUsers.filter(u => StorageService.isGoogleUser(u));

    const map = new Map();
    INITIAL_GOOGLE_USERS.forEach(igu => {
      const key = String(igu.email || igu.username).trim().toLowerCase();
      if (key && !deletedUserIds.includes(igu.id) && !deletedUserIds.includes(key)) {
        map.set(key, StorageService.normalizeGoogleUser(igu));
      }
    });
    googleList.forEach(gu => {
      if (StorageService.isGoogleUser(gu)) {
        const norm = StorageService.normalizeGoogleUser(gu);
        const key = String(norm.email || norm.username).trim().toLowerCase();
        if (key && !deletedUserIds.includes(gu.id) && !deletedUserIds.includes(key)) {
          map.set(key, norm);
        }
      }
    });
    fromAllUsers.forEach(u => {
      const norm = StorageService.normalizeGoogleUser(u);
      const key = String(norm.email || norm.username).trim().toLowerCase();
      if (key && !deletedUserIds.includes(u.id) && !deletedUserIds.includes(key)) {
        if (map.has(key)) {
          map.set(key, { ...map.get(key), ...norm });
        } else {
          map.set(key, norm);
        }
      }
    });

    return Array.from(map.values()).filter(u => {
      const key = String(u.email || u.username).trim().toLowerCase();
      return !deletedUserIds.includes(u.id) && !deletedUserIds.includes(key);
    });
  },

  setGoogleUserAccessTier: (userId, accessTier) => {
    const isUnlimited = accessTier === 'unlimited';
    const updatedData = {
      accessTier: isUnlimited ? 'unlimited' : 'trial',
      status: isUnlimited ? 'unlimited' : 'trial',
      paymentStatus: isUnlimited ? 'paid' : 'unpaid',
      isPaid: isUnlimited,
      approvedAt: isUnlimited ? new Date().toISOString() : null,
      approvedBy: isUnlimited ? 'admin' : null
    };

    const updatedUser = StorageService.updateUser(userId, updatedData);
    StorageService.broadcastGoogleUsersToCloud().catch(() => {});
    return updatedUser;
  },

  resetUserTrial: (userId) => {
    const updated = StorageService.updateUser(userId, {
      usedFeatures: {},
      totalTrialsUsed: 0,
      status: 'trial',
      accessTier: 'trial'
    });
    StorageService.broadcastGoogleUsersToCloud().catch(() => {});
  },

  checkFeatureAccess: (user, featureId) => {
    if (!user) return { allowed: false, reason: 'not_logged_in' };

    const isAdmin = user.role === 'admin' || user.username === 'philthienhao' || user.id === 'user_admin';
    if (isAdmin) return { allowed: true, isUnlimited: true };

    const isUnlimited = user.accessTier === 'unlimited' || user.status === 'unlimited' || user.isPaid === true || user.paymentStatus === 'paid';
    if (isUnlimited) return { allowed: true, isUnlimited: true };

    // Traditional pre-created seed teacher accounts are not limited
    if (!StorageService.isGoogleUser(user)) {
      return { allowed: true, isUnlimited: true };
    }

    const normFeatureId = String(featureId || 'game').trim().toLowerCase();

    // Educational 3D Geography simulations & KHTN Virtual Lab are 100% accessible for teaching
    if (normFeatureId.startsWith('geo_') || normFeatureId.startsWith('geo-') || normFeatureId.startsWith('khtn') || normFeatureId.startsWith('exp_') || normFeatureId.includes('virtual_lab') || normFeatureId === 'geo-3d-model') {
      return { allowed: true, isUnlimited: true, featureId: normFeatureId, featureName: StorageService.getFeatureDisplayName(normFeatureId) };
    }

    // Google Trial Account Check: 1 trial per specific feature/game
    const usedFeatures = (user.usedFeatures && typeof user.usedFeatures === 'object') ? user.usedFeatures : {};
    const usedCount = Number(usedFeatures[normFeatureId] || 0);

    if (usedCount >= 1) {
      return { 
        allowed: false, 
        reason: 'feature_trial_expired', 
        remaining: 0, 
        usedCount, 
        featureId: normFeatureId,
        featureName: StorageService.getFeatureDisplayName(normFeatureId)
      };
    }

    return { allowed: true, isTrial: true, remaining: 1, featureId: normFeatureId, featureName: StorageService.getFeatureDisplayName(normFeatureId) };
  },

  consumeFeatureTrial: (user, featureId, featureName) => {
    if (!user) return user;
    const isAdmin = user.role === 'admin' || user.username === 'philthienhao' || user.id === 'user_admin';
    if (isAdmin) return user;
    if (user.accessTier === 'unlimited' || user.status === 'unlimited' || user.isPaid === true || user.paymentStatus === 'paid') return user;
    if (!StorageService.isGoogleUser(user)) return user;

    const normFeatureId = String(featureId || 'game').trim().toLowerCase();
    const usedFeatures = { ...((user.usedFeatures && typeof user.usedFeatures === 'object') ? user.usedFeatures : {}) };
    usedFeatures[normFeatureId] = (Number(usedFeatures[normFeatureId]) || 0) + 1;
    const totalTrialsUsed = Object.values(usedFeatures).reduce((sum, v) => sum + (Number(v) || 0), 0);

    const friendlyName = featureName || StorageService.getFeatureDisplayName(normFeatureId);

    const updatedUser = StorageService.updateUser(user.id, {
      usedFeatures,
      totalTrialsUsed,
      status: user.accessTier === 'unlimited' ? 'unlimited' : 'trial',
      lastFeatureTried: { id: normFeatureId, name: friendlyName, at: new Date().toISOString() }
    });

    try {
      const curStr = localStorage.getItem(CURRENT_USER_KEY);
      if (curStr) {
        const curObj = JSON.parse(curStr);
        if (curObj && curObj.id === user.id) {
          localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ ...curObj, usedFeatures, totalTrialsUsed }));
        }
      }
    } catch (e) {}

    StorageService.broadcastGoogleUsersToCloud().catch(() => {});
    return updatedUser || { ...user, usedFeatures, totalTrialsUsed };
  },

  broadcastGoogleUsersToCloud: async () => {
    try {
      // 1. Fetch current cloud Google users from Supabase user_data
      const rawCloudData = await CloudStorageService.getUserPrivateCloudData('system_global', 'google_users');
      const cloudList = Array.isArray(rawCloudData) ? rawCloudData : [];

      // 2. Fetch local Google users
      const localUsers = StorageService.getGoogleUsers();

      // 3. Safe Merge: Key by email/username
      const map = new Map();

      // Populate with existing cloud data first
      cloudList.forEach(u => {
        if (StorageService.isGoogleUser(u)) {
          const norm = StorageService.normalizeGoogleUser(u);
          const key = String(norm.email || norm.username).trim().toLowerCase();
          if (key) map.set(key, norm);
        }
      });

      // Overlay with local users (merging state)
      localUsers.forEach(u => {
        if (StorageService.isGoogleUser(u)) {
          const norm = StorageService.normalizeGoogleUser(u);
          const key = String(norm.email || norm.username).trim().toLowerCase();
          if (!key) return;

          if (map.has(key)) {
            const existing = map.get(key);
            const isUnlimited = existing.accessTier === 'unlimited' || norm.accessTier === 'unlimited' || existing.isPaid || norm.isPaid;
            
            // Deep merge usedFeatures
            const mergedUsedFeatures = { ...(existing.usedFeatures || {}) };
            if (norm.usedFeatures && typeof norm.usedFeatures === 'object') {
              Object.entries(norm.usedFeatures).forEach(([fid, cnt]) => {
                mergedUsedFeatures[fid] = Math.max(Number(mergedUsedFeatures[fid] || 0), Number(cnt || 0));
              });
            }
            const totalTrials = Object.values(mergedUsedFeatures).reduce((sum, v) => sum + (Number(v) || 0), 0);

            map.set(key, {
              ...existing,
              ...norm,
              accessTier: isUnlimited ? 'unlimited' : 'trial',
              status: isUnlimited ? 'unlimited' : 'trial',
              isPaid: isUnlimited,
              paymentStatus: isUnlimited ? 'paid' : (norm.paymentStatus || existing.paymentStatus || 'unpaid'),
              totalTrialsUsed: totalTrials,
              usedFeatures: mergedUsedFeatures,
              updatedAt: new Date().toISOString()
            });
          } else {
            map.set(key, norm);
          }
        }
      });

      const mergedList = Array.from(map.values());
      if (mergedList.length > 0) {
        await CloudStorageService.saveUserPrivateCloudData('system_global', 'google_users', mergedList);
      }
    } catch (e) {
      console.warn("broadcastGoogleUsersToCloud error:", e);
    }
  },

  syncGoogleUsersWithCloud: async () => {
    try {
      // 1. Fetch from Supabase user_data (system_global_google_users)
      const cloudGUsers = await CloudStorageService.getUserPrivateCloudData('system_global', 'google_users');
      const cloudList = Array.isArray(cloudGUsers) ? cloudGUsers : [];

      // 2. Fetch all users from Supabase teachers_users
      const allCloudUsers = await CloudStorageService.getCloudUsers();
      const googleUsersFromDb = (Array.isArray(allCloudUsers) ? allCloudUsers : []).filter(u => StorageService.isGoogleUser(u));

      // 3. Combine both sources
      const allFoundGoogleUsers = [...cloudList, ...googleUsersFromDb];

      let currentUsers = StorageService.getUsers();
      let updated = false;

      allFoundGoogleUsers.forEach(cu => {
        if (!StorageService.isGoogleUser(cu)) return;
        const norm = StorageService.normalizeGoogleUser(cu);
        const cleanKey = String(norm.email || norm.username).trim().toLowerCase();
        if (!cleanKey) return;

        const idx = currentUsers.findIndex(u => {
          if (!u) return false;
          const uEmail = String(u.email || '').trim().toLowerCase();
          const uName = String(u.username || '').trim().toLowerCase();
          return uEmail === cleanKey || uName === cleanKey;
        });

        if (idx === -1) {
          currentUsers.push(norm);
          updated = true;
        } else {
          const local = currentUsers[idx];
          // Merge rich Google properties into local user without erasing trial usage
          const isUnlimited = local.accessTier === 'unlimited' || norm.accessTier === 'unlimited' || local.isPaid || norm.isPaid;

          // Deep merge usedFeatures
          const mergedUsedFeatures = { ...(local.usedFeatures || {}) };
          if (norm.usedFeatures && typeof norm.usedFeatures === 'object') {
            Object.entries(norm.usedFeatures).forEach(([fid, cnt]) => {
              mergedUsedFeatures[fid] = Math.max(Number(mergedUsedFeatures[fid] || 0), Number(cnt || 0));
            });
          }
          const totalTrials = Object.values(mergedUsedFeatures).reduce((sum, v) => sum + (Number(v) || 0), 0);

          currentUsers[idx] = {
            ...local,
            ...norm,
            authProvider: 'google',
            email: norm.email || local.email || cleanKey,
            accessTier: isUnlimited ? 'unlimited' : 'trial',
            status: isUnlimited ? 'unlimited' : 'trial',
            isPaid: isUnlimited,
            paymentStatus: isUnlimited ? 'paid' : (norm.paymentStatus || local.paymentStatus || 'unpaid'),
            totalTrialsUsed: totalTrials,
            usedFeatures: mergedUsedFeatures
          };
          updated = true;
        }
      });

      if (updated) {
        localStorage.setItem(USERS_KEY, JSON.stringify(currentUsers));
        IDBStorageService.clearAndSaveAllUsers(currentUsers).catch(() => {});
        try {
          const gUsersOnly = currentUsers.filter(u => StorageService.isGoogleUser(u));
          localStorage.setItem(GOOGLE_USERS_KEY, JSON.stringify(gUsersOnly));
          IDBStorageService.setItem(GOOGLE_USERS_KEY, gUsersOnly).catch(() => {});
        } catch (e) {}
      }

      // Re-broadcast merged list to Cloud KV so Supabase is always fully synchronized
      StorageService.broadcastGoogleUsersToCloud().catch(() => {});

      return StorageService.getGoogleUsers();
    } catch (e) {
      console.warn("syncGoogleUsersWithCloud error:", e);
      return StorageService.getGoogleUsers();
    }
  },

  // Base Games (Store Catalog)
  getBaseGames: () => {
    StorageService.init();
    let games = [];
    try {
      games = JSON.parse(localStorage.getItem(BASE_GAMES_KEY) || '[]');
      if (!Array.isArray(games)) games = [];
    } catch (e) {
      games = [];
    }

    // Always guarantee all INITIAL_BASE_GAMES exist in games
    const existingIds = new Set(games.map(g => g.id));
    let updated = false;
    INITIAL_BASE_GAMES.forEach(bg => {
      const idx = games.findIndex(g => g && g.id === bg.id);
      if (idx === -1) {
        games.push(bg);
        updated = true;
      }
    });

    // Remove classroom-timer-game from store catalog as it lives in dedicated "Đồng hồ bấm giờ" tab
    games = games.filter(g => g && g.id !== 'classroom-timer-game' && g.engineType !== 'classroom-timer');

    // Ensure category, flags, and realistic playsCount (> 100) are synchronized with system definitions
    games = games.map(g => {
      if (!g || typeof g !== 'object') return g;
      let modified = { ...g };
      if (typeof modified.playsCount !== 'number' || modified.playsCount < 100) {
        modified.playsCount = getRealisticPlayCount(modified);
        updated = true;
      }

      const isPicker = modified.isStudentPicker || 
                       ['duck-race', 'turtle-race', 'marble-race', 'claw-machine', 'student-group-divider', 'astronaut-explorer', 'magic-hat', 'magic-grimoire'].includes(modified.engineType) || 
                       ['duck-race-quiz', 'turtle-race-quiz', 'marble-race-quiz', 'claw-machine-quiz', 'student-group-divider-quiz', 'astronaut-quiz', 'magic-hat-quiz', 'magic-grimoire-quiz'].includes(modified.id);
      if (isPicker) {
        return { ...modified, category: 'Gọi tên và chia nhóm', isStudentPicker: true };
      }

      const isTool = modified.isClassroomTool || 
                     modified.engineType === 'classroom-timer' || 
                     modified.id === 'classroom-timer-game';
      if (isTool) {
        return { ...modified, category: 'Công cụ Lớp học', isClassroomTool: true };
      }

      return modified;
    });

    // Sắp xếp toàn bộ game theo thứ tự bảng chữ cái tiếng Việt (A -> Z)
    const finalSortedGames = sortGamesAlphabetically(
      games
        .filter(g => g && g.id !== 'wheel-quiz' && g.engineType !== 'wheel' && g.id !== 'tug-of-war-game')
        .map(g => {
          if (g.id === 'tug-of-war-dual-game' || g.engineType === 'tug-of-war-dual') {
            return { ...g, icon: '🪢' };
          }
          return g;
        })
    );

    try {
      localStorage.setItem(BASE_GAMES_KEY, JSON.stringify(finalSortedGames));
    } catch (e) {}

    return finalSortedGames;
  },

  sortGamesAlphabetically: (list) => sortGamesAlphabetically(list),

  // Lấy chủ đề giao diện trò chơi (Mặc định: 'default', Noel: 'noel', Tết: 'tet')
  getGameTheme: (gameId = null) => {
    try {
      if (gameId) {
        const specific = localStorage.getItem(`gvd_theme_${gameId}`);
        if (specific) return specific;
      }
      return localStorage.getItem('gvd_active_theme') || 'default';
    } catch (e) {
      return 'default';
    }
  },

  // Cài đặt chủ đề giao diện trò chơi (cho riêng game hoặc toàn hệ thống)
  setGameTheme: (theme, gameId = null, applyToAll = false) => {
    try {
      if (applyToAll) {
        localStorage.setItem('gvd_active_theme', theme);
        // Xóa các override riêng để tất cả game nhận theme chung
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith('gvd_theme_')) {
            keysToRemove.push(key);
          }
        }
        keysToRemove.forEach(k => localStorage.removeItem(k));
      } else if (gameId) {
        localStorage.setItem(`gvd_theme_${gameId}`, theme);
      } else {
        localStorage.setItem('gvd_active_theme', theme);
      }
    } catch (e) {}
  },

  getRealisticPlayCount: (game) => getRealisticPlayCount(game),

  incrementPlayCount: (gameId, isSavedGame = false) => {
    if (!gameId) return;
    if (isSavedGame) {
      try {
        let saved = JSON.parse(localStorage.getItem(SAVED_GAMES_KEY) || '[]');
        saved = saved.map(g => {
          if (g.id === gameId) {
            const current = (typeof g.playsCount === 'number' && g.playsCount >= 100) ? g.playsCount : getRealisticPlayCount(g);
            return { ...g, playsCount: current + 1 };
          }
          return g;
        });
        localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(saved));
      } catch (e) {}
    } else {
      try {
        let base = JSON.parse(localStorage.getItem(BASE_GAMES_KEY) || '[]');
        base = base.map(g => {
          if (g.id === gameId || g.engineType === gameId) {
            const current = (typeof g.playsCount === 'number' && g.playsCount >= 100) ? g.playsCount : getRealisticPlayCount(g);
            return { ...g, playsCount: current + 1 };
          }
          return g;
        });
        localStorage.setItem(BASE_GAMES_KEY, JSON.stringify(base));
      } catch (e) {}
    }
  },

  addBaseGame: (gameData) => {
    const games = StorageService.getBaseGames();
    const newGame = {
      id: `game_${Date.now()}`,
      playsCount: getRealisticPlayCount(gameData),
      gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
      icon: '🎮',
      ...gameData
    };
    games.unshift(newGame);
    localStorage.setItem(BASE_GAMES_KEY, JSON.stringify(games));
    return newGame;
  },

  deleteBaseGame: (target) => {
    StorageService.init();
    const idToDelete = (target && typeof target === 'object') ? target.id : target;
    if (!idToDelete) return;
    let games = StorageService.getBaseGames();
    games = games.filter(g => g.id !== idToDelete);
    localStorage.setItem(BASE_GAMES_KEY, JSON.stringify(games));
  },

  // Per-User Deleted Game Blacklist Management (Zero Resurrect Guarantee)
  getDeletedGameIds: (userId) => {
    const effectiveId = StorageService.getEffectiveUserId(userId);
    const key = `gvd_deleted_game_ids_${effectiveId}`;
    let deleted = [];
    try {
      deleted = JSON.parse(localStorage.getItem(key) || '[]');
      if (!Array.isArray(deleted)) deleted = [];
    } catch (e) {
      deleted = [];
    }
    try {
      const globalDeleted = JSON.parse(localStorage.getItem('gvd_deleted_game_ids') || '[]');
      if (Array.isArray(globalDeleted)) {
        globalDeleted.forEach(id => {
          if (id && !deleted.includes(id)) deleted.push(id);
        });
      }
    } catch (e) {}
    return deleted;
  },

  addDeletedGameId: (userId, gameId) => {
    if (!gameId) return;
    const effectiveId = StorageService.getEffectiveUserId(userId);
    const key = `gvd_deleted_game_ids_${effectiveId}`;
    const deleted = StorageService.getDeletedGameIds(effectiveId);
    if (!deleted.includes(gameId)) {
      deleted.push(gameId);
      try {
        localStorage.setItem(key, JSON.stringify(deleted));
        localStorage.setItem('gvd_deleted_game_ids', JSON.stringify(deleted));
      } catch (e) {}
      IDBStorageService.setItem(key, deleted).catch(() => {});
      if (effectiveId) {
        CloudStorageService.saveUserPrivateCloudData(effectiveId, 'deleted_game_ids', deleted).catch(() => {});
      }
    }
  },

  // Teacher Saved Games - STRICTLY filtered per userId for data isolation & blacklisted deletions
  getTeacherSavedGames: (userId) => {
    StorageService.init();

    const effectiveUserId = StorageService.getEffectiveUserId(userId);
    const deletedIds = StorageService.getDeletedGameIds(effectiveUserId);

    let diskSaved = [];
    try {
      diskSaved = JSON.parse(localStorage.getItem(SAVED_GAMES_KEY) || '[]');
      if (!Array.isArray(diskSaved)) diskSaved = [];
    } catch (e) {
      diskSaved = [];
    }

    // Merge disk into runtime cache (all users' games stored together, keyed by id)
    if (!runtimeSavedGamesCache || !Array.isArray(runtimeSavedGamesCache)) {
      runtimeSavedGamesCache = diskSaved.length > 0 ? diskSaved : [...INITIAL_SAVED_GAMES];
    } else {
      diskSaved.forEach(dg => {
        if (dg && dg.id && !runtimeSavedGamesCache.some(cg => cg.id === dg.id)) {
          runtimeSavedGamesCache.push(dg);
        }
      });
    }

    // Always merge missing INITIAL_SAVED_GAMES entries (e.g. newly added seed games)
    INITIAL_SAVED_GAMES.forEach(ig => {
      if (ig && ig.id && !runtimeSavedGamesCache.some(cg => cg.id === ig.id)) {
        runtimeSavedGamesCache.push(ig);
      }
    });

    // Auto-repair missing/corrupted engineTypes or thumbnails on existing cached items
    runtimeSavedGamesCache.forEach(g => {
      if (!g) return;
      const t = String(g.title || g.lessonTitle || g.name || g.id || '').toLowerCase();
      if (t.includes('bao bố') || t.includes('nhảy bao') || (g.id && g.id.includes('math-sack'))) {
        g.engineType = 'math-sack-race';
        g.thumbnail = '/thumbnails/thumb_math_sack_race.jpg';
        g.icon = '🦘';
      } else if (t.includes('cướp biển') || t.includes('tàu cướp') || (g.id && g.id.includes('pirate-ship'))) {
        g.engineType = 'pirate-ship-battle';
        g.thumbnail = '/thumbnails/thumb_pirate_ship_battle.jpg';
        g.icon = '🏴‍☠️';
      } else if (t.includes('đồng hồ') || t.includes('đếm ngược') || (g.id && g.id.includes('classroom-timer'))) {
        g.engineType = 'classroom-timer';
        g.thumbnail = '/thumbnails/thumb_classroom_timer.jpg';
        g.icon = '⏳';
      } else if (t.includes('từ ơi') || t.includes('đứng lại') || (g.id && g.id.includes('bouncing-words'))) {
        g.engineType = 'bouncing-words';
        g.thumbnail = '/thumbnails/thumb_bouncing_words.jpg';
        g.icon = '☁️';
      }
    });

    // Clean up any corrupt entries and exclude blacklisted deleted game IDs
    const cleanSaved = runtimeSavedGamesCache.filter(g =>
      g && typeof g === 'object' && !Array.isArray(g) && (g.title || g.lessonTitle || g.name || g.id) && !deletedIds.includes(g.id)
    );
    runtimeSavedGamesCache = cleanSaved;

    // CRITICAL: Return games belonging to the current user OR initial sample games (unless blacklisted deleted)
    if (!effectiveUserId) return [];
    return cleanSaved.filter(g => (g.userId === effectiveUserId || (g.userId === 'user_admin' && !deletedIds.includes(g.id))) && g.id !== 'saved_sample_classroom_timer' && g.baseGameId !== 'classroom-timer-game' && g.engineType !== 'classroom-timer');
  },

  saveTeacherGame: (arg1, arg2) => {
    StorageService.init();
    const activeCurrentUser = StorageService.getCurrentUser();
    let targetUserId = activeCurrentUser?.id || 'user_admin';
    let rawGameData = null;

    if (arg1 && typeof arg1 === 'object') {
      rawGameData = arg1;
      targetUserId = (rawGameData.userId && rawGameData.userId !== 'user_admin') ? rawGameData.userId : (activeCurrentUser?.id || rawGameData.userId || 'user_admin');
    } else if (arg2 && typeof arg2 === 'object') {
      rawGameData = arg2;
      targetUserId = (typeof arg1 === 'string' && arg1 && arg1 !== 'user_admin') ? arg1 : (activeCurrentUser?.id || rawGameData.userId || 'user_admin');
    } else if (typeof arg1 === 'string') {
      targetUserId = arg1;
      if (arg2 && typeof arg2 === 'object') rawGameData = arg2;
    }

    if (!rawGameData || typeof rawGameData !== 'object') {
      console.warn("StorageService.saveTeacherGame: Invalid rawGameData payload", arg1, arg2);
      return null;
    }

    if (!Array.isArray(runtimeSavedGamesCache)) {
      runtimeSavedGamesCache = [];
    }

    const gameId = (rawGameData.id && typeof rawGameData.id === 'string' && rawGameData.id.trim() && rawGameData.id.startsWith('saved_')) 
      ? rawGameData.id 
      : `saved_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

    // Optimize secret key image if payload is large
    let safeSecretImage = rawGameData.secretImage || rawGameData.bgImageUrl || '';
    if (safeSecretImage && safeSecretImage.length > 300000) {
      safeSecretImage = safeSecretImage.substring(0, 100000);
    }

    // Deep sanitize questions to prevent non-serializable properties
    const cleanQuestions = (Array.isArray(rawGameData.questions) ? rawGameData.questions : []).map((q, idx) => ({
      id: q.id || `q_${idx}_${Date.now()}`,
      question: String(q.question || '').trim(),
      options: Array.isArray(q.options) ? q.options.map(opt => String(opt || '').trim()) : [],
      correct: String(q.correct || 'A').toUpperCase().trim(),
      explanation: String(q.explanation || '').trim(),
      image: typeof q.image === 'string' && q.image.length < 200000 ? q.image : ''
    }));

    const rawTitleStr = String(rawGameData.title || rawGameData.lessonTitle || '').toLowerCase();
    const rawIdStr = String(rawGameData.baseGameId || rawGameData.id || '').toLowerCase();
    let resolvedEngineType = rawGameData.engineType;
    if (rawTitleStr.includes('từ ơi') || rawTitleStr.includes('đứng lại') || rawIdStr.includes('bouncing-words')) resolvedEngineType = 'bouncing-words';
    else if (rawTitleStr.includes('bao bố') || rawTitleStr.includes('nhảy bao') || rawIdStr.includes('math-sack')) resolvedEngineType = 'math-sack-race';
    else if (rawTitleStr.includes('cướp biển') || rawTitleStr.includes('tàu cướp') || rawIdStr.includes('pirate-ship')) resolvedEngineType = 'pirate-ship-battle';
    else if (rawTitleStr.includes('đồng hồ') || rawTitleStr.includes('đếm ngược') || rawIdStr.includes('classroom-timer')) resolvedEngineType = 'classroom-timer';
    else if (rawTitleStr.includes('bắt chước')) resolvedEngineType = 'pose-imitation';
    else if (rawTitleStr.includes('nghiêng đầu')) resolvedEngineType = 'head-tilt';
    else if (rawTitleStr.includes('diệt muỗi') || rawTitleStr.includes('đập muỗi') || rawTitleStr.includes('muỗi') || rawIdStr.includes('mosquito')) resolvedEngineType = 'mosquito-slayer';
    else if (rawTitleStr.includes('kéo co đôi') || rawTitleStr.includes('kéo co kiến thức')) resolvedEngineType = 'tug-of-war-dual';
    else if (rawTitleStr.includes('20/10') || rawTitleStr.includes('20-10') || rawTitleStr.includes('mẹ yêu con') || rawTitleStr.includes('phụ nữ việt nam') || rawTitleStr.includes('giải mã bức tranh') || rawIdStr.includes('2010') || rawIdStr.includes('heart-puzzle') || rawIdStr.includes('heart-reveal')) resolvedEngineType = 'heart-reveal-2010';
    else if (rawTitleStr.includes('kéo co')) resolvedEngineType = 'tug-of-war';
    else if (rawTitleStr.includes('triệu phú')) resolvedEngineType = 'millionaire';
    else if (rawTitleStr.includes('hộp quà')) resolvedEngineType = 'mystery-box';
    else if (rawTitleStr.includes('mảnh ghép') || rawTitleStr.includes('bức ảnh')) resolvedEngineType = 'picture-reveal';
    else if (rawTitleStr.includes('ô chữ')) resolvedEngineType = 'crossword';
    else if (rawTitleStr.includes('đoàn tàu') || rawTitleStr.includes('tàu hỏa')) resolvedEngineType = 'train';
    else if (rawTitleStr.includes('flashcard') || rawTitleStr.includes('thẻ ghi nhớ')) resolvedEngineType = 'flashcard';
    else if (rawTitleStr.includes('chém hoa quả') || rawTitleStr.includes('trái cây')) resolvedEngineType = 'fruit-ninja';
    else if (rawTitleStr.includes('đua xe')) resolvedEngineType = 'car-race';
    else if (rawTitleStr.includes('dò mìn')) resolvedEngineType = 'minesweeper';
    else if (rawTitleStr.includes('từ bay') || rawTitleStr.includes('từ ngữ biết bay')) resolvedEngineType = 'flying-words';
    else if (rawTitleStr.includes('nối ý') || rawTitleStr.includes('ghép cặp')) resolvedEngineType = 'matching-pairs';
    else if (rawTitleStr.includes('đua vịt') || rawIdStr.includes('duck')) resolvedEngineType = 'duck-race';
    else if (rawTitleStr.includes('đua rùa') || rawIdStr.includes('turtle')) resolvedEngineType = 'turtle-race';
    else if (rawTitleStr.includes('gắp thú') || rawIdStr.includes('claw-machine')) resolvedEngineType = 'claw-machine';
    else if (rawTitleStr.includes('phi hành gia') || rawIdStr.includes('astronaut')) resolvedEngineType = 'astronaut-explorer';
    else if (rawTitleStr.includes('chiếc mũ') || rawTitleStr.includes('hộp quà') || rawIdStr.includes('magic-hat')) resolvedEngineType = 'magic-hat';
    else if (rawTitleStr.includes('cổ thư') || rawIdStr.includes('magic-grimoire')) resolvedEngineType = 'magic-grimoire';
    else if (rawTitleStr.includes('chia nhóm') || rawIdStr.includes('student-group-divider')) resolvedEngineType = 'student-group-divider';
    else if (rawTitleStr.includes('đua bi') || rawIdStr.includes('marble-race')) resolvedEngineType = 'marble-race';
    else if (rawTitleStr.includes('rừng xanh')) resolvedEngineType = 'jungle-rescue';
    else if (rawTitleStr.includes('jeopardy')) resolvedEngineType = 'jeopardy';
    else if (rawTitleStr.includes('mario')) resolvedEngineType = 'mario-race';
    else if (rawTitleStr.includes('xây tháp') || rawTitleStr.includes('xây nhà')) resolvedEngineType = 'tower-builder';
    else if (rawIdStr.includes('pose')) resolvedEngineType = 'pose-imitation';
    else if (rawIdStr.includes('head-tilt')) resolvedEngineType = 'head-tilt';
    else if (rawIdStr.includes('tug-of-war-dual')) resolvedEngineType = 'tug-of-war-dual';
    else if (rawIdStr.includes('mario')) resolvedEngineType = 'mario-race';
    else if (rawIdStr.includes('tower')) resolvedEngineType = 'tower-builder';
    else if (!resolvedEngineType || resolvedEngineType === 'tug-of-war-dual') {
      resolvedEngineType = rawGameData.baseGameId || 'wheel';
    }

    const isPickerGame = Boolean(
      rawGameData.isStudentPicker ||
      ['duck-race', 'turtle-race', 'marble-race', 'claw-machine', 'student-group-divider', 'astronaut-explorer', 'magic-hat', 'magic-grimoire'].includes(resolvedEngineType) ||
      ['duck-race-quiz', 'turtle-race-quiz', 'marble-race-quiz', 'claw-machine-quiz', 'student-group-divider-quiz', 'astronaut-quiz', 'magic-hat-quiz', 'magic-grimoire-quiz'].includes(rawGameData.baseGameId) ||
      ['duck-race-quiz', 'turtle-race-quiz', 'marble-race-quiz', 'claw-machine-quiz', 'student-group-divider-quiz', 'astronaut-quiz', 'magic-hat-quiz', 'magic-grimoire-quiz'].includes(rawGameData.id)
    );

    const gameToSave = {
      ...rawGameData,
      id: gameId,
      userId: targetUserId || rawGameData.userId || 'user_admin',
      title: rawGameData.title || rawGameData.lessonTitle || (isPickerGame ? 'Đua Vịt Gọi Tên' : 'Bài Game Cá Nhân'),
      lessonTitle: rawGameData.lessonTitle || rawGameData.title || 'Bài Game Cá Nhân',
      questions: cleanQuestions,
      students: Array.isArray(rawGameData.students) ? rawGameData.students : (Array.isArray(rawGameData.studentList) ? rawGameData.studentList.map((s, idx) => typeof s === 'string' ? { id: `st_${idx}`, name: s, note: '' } : s) : []),
      studentList: Array.isArray(rawGameData.studentList) ? rawGameData.studentList : (Array.isArray(rawGameData.students) ? rawGameData.students.map(s => typeof s === 'string' ? s : (s.name || '')) : []),
      isStudentPicker: isPickerGame,
      category: isPickerGame ? 'Gọi tên và chia nhóm' : (rawGameData.category || 'Trắc nghiệm kịch tính'),
      engineType: resolvedEngineType,
      icon: rawGameData.icon || (isPickerGame ? '🦆' : '🎮'),
      gradient: rawGameData.gradient || (isPickerGame ? 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)' : 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'),
      secretImage: safeSecretImage,
      bgImageUrl: safeSecretImage,
      isSaved: true,
      isSavedGame: true,
      updatedAt: new Date().toISOString().split('T')[0]
    };

    const existingIndex = runtimeSavedGamesCache.findIndex(g => g.id === gameToSave.id);

    if (existingIndex >= 0) {
      runtimeSavedGamesCache[existingIndex] = gameToSave;
    } else {
      runtimeSavedGamesCache.unshift(gameToSave);
    }

    try {
      localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(runtimeSavedGamesCache));
    } catch (e) {
      console.warn("Storage quota limit reached, trimming large image strings:", e);
      const slimmed = runtimeSavedGamesCache.map(g => {
        const copy = { ...g };
        if (copy.secretImage && copy.secretImage.length > 20000) delete copy.secretImage;
        if (copy.bgImageUrl && copy.bgImageUrl.length > 20000) delete copy.bgImageUrl;
        if (Array.isArray(copy.questions)) {
          copy.questions = copy.questions.map(q => {
            const qCopy = { ...q };
            if (qCopy.image && qCopy.image.length > 20000) delete qCopy.image;
            return qCopy;
          });
        }
        return copy;
      });
      try {
        localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(slimmed));
      } catch (e2) {
        console.error("Critical error writing to localStorage:", e2);
      }
    }

    // Always persist to IndexedDB asynchronously as permanent 500MB+ backup
    IDBStorageService.saveGame(gameToSave).catch(() => {});

    // Sync user's saved games to Cloud Storage asynchronously
    if (targetUserId) {
      const userGames = StorageService.getTeacherSavedGames(targetUserId);
      CloudStorageService.saveUserPrivateCloudData(targetUserId, 'saved_games', userGames).catch(() => {});
    }

    return gameToSave;
  },

  updateGameLessonTitle: (gameId, lessonTitle) => {
    StorageService.init();
    const effectiveGameId = lessonTitle ? gameId : gameId;
    const effectiveTitle = lessonTitle || gameId;
    
    if (Array.isArray(runtimeSavedGamesCache)) {
      const idx = runtimeSavedGamesCache.findIndex(g => g.id === effectiveGameId);
      if (idx >= 0) {
        runtimeSavedGamesCache[idx].lessonTitle = effectiveTitle;
        runtimeSavedGamesCache[idx].title = effectiveTitle;
        IDBStorageService.saveGame(runtimeSavedGamesCache[idx]).catch(() => {});
      }
    }

    const allSaved = JSON.parse(localStorage.getItem(SAVED_GAMES_KEY) || '[]');
    const savedIdx = allSaved.findIndex(g => g.id === effectiveGameId);
    if (savedIdx >= 0) {
      allSaved[savedIdx].lessonTitle = effectiveTitle;
      allSaved[savedIdx].title = effectiveTitle;
      try { localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(allSaved)); } catch (e) {}
    }
    const games = StorageService.getBaseGames();
    const baseIdx = games.findIndex(g => g.id === effectiveGameId);
    if (baseIdx >= 0) {
      games[baseIdx].lessonTitle = effectiveTitle;
      try { localStorage.setItem(BASE_GAMES_KEY, JSON.stringify(games)); } catch (e) {}
    }
  },

  updateTeacherGameLessonTitle: (arg1, arg2, arg3) => {
    if (arg3) {
      return StorageService.updateGameLessonTitle(arg2, arg3);
    }
    return StorageService.updateGameLessonTitle(arg1, arg2);
  },

  deleteTeacherGame: (target, userId) => {
    StorageService.init();
    const idToDelete = (target && typeof target === 'object') ? target.id : target;
    if (!idToDelete) return;

    const effectiveUserId = userId || (target && typeof target === 'object' && target.userId) || StorageService.getCurrentUser()?.id || 'user_admin';

    // 1. Record in per-user deleted game blacklist
    StorageService.addDeletedGameId(effectiveUserId, idToDelete);

    // 2. Remove from runtimeSavedGamesCache
    if (Array.isArray(runtimeSavedGamesCache)) {
      runtimeSavedGamesCache = runtimeSavedGamesCache.filter(g => g.id !== idToDelete);
    }

    // 3. Remove from LocalStorage
    let allSaved = JSON.parse(localStorage.getItem(SAVED_GAMES_KEY) || '[]');
    allSaved = allSaved.filter(g => g.id !== idToDelete);
    try {
      localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(allSaved));
    } catch (e) {}

    // 4. Always delete from IndexedDB asynchronously
    IDBStorageService.deleteGame(idToDelete).catch(() => {});

    // 5. Cloud Storage Sync: update remaining user games and deleted game IDs on Cloud
    if (effectiveUserId) {
      const userGames = StorageService.getTeacherSavedGames(effectiveUserId);
      CloudStorageService.saveUserPrivateCloudData(effectiveUserId, 'saved_games', userGames).catch(() => {});
      const deletedIds = StorageService.getDeletedGameIds(effectiveUserId);
      CloudStorageService.saveUserPrivateCloudData(effectiveUserId, 'deleted_game_ids', deletedIds).catch(() => {});
    }
  },

  deleteTeacherSavedGame: (arg1, arg2) => {
    let effectiveUserId = StorageService.getCurrentUser()?.id || 'user_admin';
    let gameId = null;
    if (typeof arg1 === 'string' && arg2) {
      effectiveUserId = arg1;
      gameId = (typeof arg2 === 'object') ? arg2.id : arg2;
    } else {
      gameId = (arg1 && typeof arg1 === 'object') ? arg1.id : arg1;
      if (arg1 && typeof arg1 === 'object' && arg1.userId) {
        effectiveUserId = arg1.userId;
      }
    }
    return StorageService.deleteTeacherGame(gameId, effectiveUserId);
  },

  // Homeroom Class Management Service
  getTeacherHomeroom: (userId) => {
    StorageService.init();
    const effectiveId = userId || StorageService.getCurrentUser()?.id || 'user_admin';
    const key = `gvd_homeroom_${effectiveId}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') {
          if (Array.isArray(parsed.students)) {
            parsed.students = parsed.students.filter(s => !isUnwantedTestStudent(s));
          }
          return parsed;
        }
      } catch (e) {
        // Fallback to initial
      }
    }

    // Dynamic class name tailored per teacher account
    const users = StorageService.getUsers();
    const targetTeacher = users.find(u => u && u.id === effectiveId) || INITIAL_USERS.find(iu => iu.id === effectiveId);

    let defaultClassName = targetTeacher ? `Lớp Chủ Nhiệm (${targetTeacher.name})` : 'Lớp Chủ Nhiệm 10A1';
    if (effectiveId === 'user_admin') defaultClassName = 'Lớp Chủ Nhiệm 12A1 (Admin)';
    
    const sampleClass = {
      isCustomized: false,
      className: defaultClassName,
      schoolYear: '2026 - 2027',
      classBgImage: '',
      students: [
        {
          id: 'st_101',
          studentId: 'HS1001',
          name: 'Nguyễn Văn An',
          dob: '2010-08-15',
          gender: 'Nam',
          fatherName: 'Nguyễn Văn Bình',
          motherName: 'Lê Thị Mai',
          phone: '0905123456',
          address: '123 Nguyễn Tất Thành, Đà Nẵng',
          avatar: '',
          teacherNotes: 'Học sinh hăng hái phát biểu, là lớp trưởng trách nhiệm.',
          academicProgress: 'Tiến bộ xuất sắc',
          violations: [
            { id: 'v1', date: '2026-01-10', title: 'Đi học muộn 15 phút', severity: 'Nhẹ', note: 'Đã nhắc nhở lần 1' },
            { id: 'v2', date: '2026-02-05', title: 'Không làm bài tập Ngữ Văn', severity: 'Trung bình', note: 'Đã viết bản kiểm điểm' },
            { id: 'v3', date: '2026-02-18', title: 'Nói chuyện riêng trong giờ học', severity: 'Nhẹ', note: 'Đã báo phụ huynh' }
          ],
          rewards: [
            { id: 'r1', date: '2026-01-20', title: 'Giải Nhất Cờ Vua Cấp Trường', bonus: '+20 điểm thi đua' }
          ]
        },
        {
          id: 'st_102',
          studentId: 'HS1002',
          name: 'Trần Thị Bảo Ngọc',
          dob: '2010-08-22',
          gender: 'Nữ',
          fatherName: 'Trần Văn Hùng',
          motherName: 'Phạm Thị Lan',
          phone: '0914987654',
          address: '45 Điện Biên Phủ, Đà Nẵng',
          avatar: '',
          teacherNotes: 'Ngoan ngoãn, vẽ đẹp, thường xuyên giúp đỡ bạn bè.',
          academicProgress: 'Khá - Giỏi',
          violations: [],
          rewards: [
            { id: 'r2', date: '2026-02-01', title: 'Học Sinh Giỏi Học Kỳ I', bonus: 'Giấy khen trường' }
          ]
        },
        {
          id: 'st_103',
          studentId: 'HS1003',
          name: 'Lê Hoàng Quốc Bảo',
          dob: '2010-03-12',
          gender: 'Nam',
          fatherName: 'Lê Quốc Việt',
          motherName: 'Nguyễn Thị Hồng',
          phone: '0988112233',
          address: '78 Lê Duẩn, Đà Nẵng',
          avatar: '',
          teacherNotes: 'Cần chú ý hơn trong giờ Toán, đôi lúc còn ham chơi.',
          academicProgress: 'Cần cố gắng thêm',
          violations: [
            { id: 'v4', date: '2026-01-15', title: 'Quên mang đồng phục', severity: 'Nhẹ', note: 'Đã nhắc nhở' }
          ],
          rewards: []
        },
        {
          id: 'st_104',
          studentId: 'HS1004',
          name: 'Phạm Vũ Hoàng Thảo',
          dob: '2010-08-05',
          gender: 'Nữ',
          fatherName: 'Phạm Vũ Hoàng',
          motherName: 'Đỗ Thị Hương',
          phone: '0977334455',
          address: '234 Trần Phú, Đà Nẵng',
          avatar: '',
          teacherNotes: 'Tích cực tham gia văn nghệ trường, hát hay.',
          academicProgress: 'Tiến bộ nhanh',
          violations: [],
          rewards: [
            { id: 'r3', date: '2026-01-25', title: 'Giải Ba Tiếng Hát Học Sinh', bonus: '+15 điểm' }
          ]
        },
        {
          id: 'st_105',
          studentId: 'HS1005',
          name: 'Võ Minh Đạt',
          dob: '2010-11-30',
          gender: 'Nam',
          fatherName: 'Võ Thành Công',
          motherName: 'Trịnh Thị Nga',
          phone: '0935667788',
          address: '15 Nguyễn Văn Linh, Đà Nẵng',
          avatar: '',
          teacherNotes: 'Tốt tư duy Toán tin, ham học hỏi các ứng dụng mới.',
          academicProgress: 'Xuất sắc',
          violations: [],
          rewards: [
            { id: 'r4', date: '2026-02-10', title: 'Đạt 100 điểm Trắc Nghiệm Tin Học', bonus: 'Tuyên dương toàn trường' }
          ]
        }
      ]
    };

    // For admin (user_admin), return full initial sample class
    if (effectiveId === 'user_admin') {
      return sampleClass;
    }

    // For non-admin teacher accounts, return clean empty class so sample students NEVER pollute or overwrite custom homeroom
    return {
      isCustomized: false,
      className: defaultClassName,
      schoolYear: '2026 - 2027',
      classBgImage: '',
      classPhoto: '',
      pointRules: {
        basePoints: 100,
        rewardBonus: 10,
        violationDeduction: 5,
        topHonorsCount: 3
      },
      students: []
    };
  },

  syncHomeroomWithIndexedDB: async (userId) => {
    StorageService.init();
    const effectiveId = userId || StorageService.getCurrentUser()?.id || 'user_admin';
    const key = `gvd_homeroom_${effectiveId}`;

    // 1. Check LocalStorage first if customized
    const localStored = localStorage.getItem(key);
    if (localStored) {
      try {
        const parsed = JSON.parse(localStored);
        if (parsed && typeof parsed === 'object' && parsed.isCustomized) {
          if (Array.isArray(parsed.students)) {
            parsed.students = parsed.students.filter(s => !isUnwantedTestStudent(s));
          }
          IDBStorageService.setItem(key, parsed).catch(() => {});
          CloudStorageService.saveUserPrivateCloudData(effectiveId, 'homeroom', parsed).catch(() => {});
          return parsed;
        }
      } catch (e) {}
    }

    // 2. Try IndexedDB Permanent Storage next
    try {
      const idbClass = await IDBStorageService.getItem(key);
      if (idbClass && typeof idbClass === 'object' && Array.isArray(idbClass.students)) {
        idbClass.students = idbClass.students.filter(s => !isUnwantedTestStudent(s));
        try {
          localStorage.setItem(key, JSON.stringify(idbClass));
        } catch(err) {}
        CloudStorageService.saveUserPrivateCloudData(effectiveId, 'homeroom', idbClass).catch(() => {});
        return idbClass;
      }
    } catch(e) {}
    
    // 3. Try Cloud API Vercel Serverless Sync last
    try {
      const cloudClass = await CloudStorageService.getUserPrivateCloudData(effectiveId, 'homeroom');
      if (cloudClass && typeof cloudClass === 'object' && Array.isArray(cloudClass.students) && cloudClass.isCustomized) {
        cloudClass.students = cloudClass.students.filter(s => !isUnwantedTestStudent(s));
        try {
          localStorage.setItem(key, JSON.stringify(cloudClass));
        } catch (err) {}
        IDBStorageService.setItem(key, cloudClass).catch(() => {});
        return cloudClass;
      }
    } catch (e) {}
    
    return StorageService.getTeacherHomeroom(effectiveId);
  },

  saveTeacherHomeroom: (userId, classData) => {
    StorageService.init();
    const effectiveId = userId || StorageService.getCurrentUser()?.id || 'user_admin';
    const key = `gvd_homeroom_${effectiveId}`;
    
    if (!classData) return classData;

    // Mark as customized so default sample class is NEVER injected over user's setup
    const updatedClassData = { ...classData, isCustomized: true };
    if (Array.isArray(updatedClassData.students)) {
      updatedClassData.students = updatedClassData.students.filter(s => !isUnwantedTestStudent(s));
    }

    // 1. Pre-save any student base64 avatars to AvatarStorageService to shrink payload
    if (Array.isArray(updatedClassData.students)) {
      updatedClassData.students.forEach(st => {
        if (st && st.id && st.avatar && st.avatar.length > 500) {
          AvatarStorageService.saveAvatar(st.id, st.avatar);
        }
      });
    }

    // 2. Save full object to IndexedDB (Unified IDB Storage)
    IDBStorageService.setItem(key, updatedClassData).catch(() => {});

    // 3. Save to localStorage with QuotaExceeded fallback handling
    try {
      localStorage.setItem(key, JSON.stringify(updatedClassData));
    } catch (e) {
      console.warn("StorageService: localStorage quota error handled, stripping heavy images for LocalStorage", e);
      const lightClass = {
        ...updatedClassData,
        classBgImage: updatedClassData.classBgImage && updatedClassData.classBgImage.length > 1000 ? '' : updatedClassData.classBgImage,
        classPhoto: updatedClassData.classPhoto && updatedClassData.classPhoto.length > 1000 ? '' : updatedClassData.classPhoto,
        students: (updatedClassData.students || []).map(st => ({
          ...st,
          avatar: st.avatar && st.avatar.length > 1000 ? '' : st.avatar
        }))
      };
      try {
        localStorage.setItem(key, JSON.stringify(lightClass));
      } catch (e2) {}
    }

    if (effectiveId) {
      CloudStorageService.saveUserPrivateCloudData(effectiveId, 'homeroom', updatedClassData).catch(() => {});
    }

    return updatedClassData;
  },

  resetTeacherHomeroom: (userId, mode = 'sample', currentClassOverride = null) => {
    StorageService.init();
    const effectiveId = userId || StorageService.getCurrentUser()?.id || 'user_admin';
    const key = `gvd_homeroom_${effectiveId}`;
    if (mode === 'clear') {
      const emptyClass = {
        isCustomized: true,
        className: 'Lớp Chủ Nhiệm Mới',
        schoolYear: '2026 - 2027',
        classBgImage: '',
        classPhoto: '',
        students: [],
        updatedAt: new Date().toISOString()
      };
      return StorageService.saveTeacherHomeroom(effectiveId, emptyClass);
    }

    if (mode === 'points_zero' || mode === 'points_100' || mode === 'points_100_keep_records') {
      const currentClass = (currentClassOverride && typeof currentClassOverride === 'object' && Array.isArray(currentClassOverride.students))
        ? currentClassOverride
        : StorageService.getTeacherHomeroom(effectiveId);
      const targetBasePoints = mode === 'points_zero' ? 0 : 100;
      const keepRecords = mode === 'points_100_keep_records';
      const updatedStudents = (currentClass?.students || []).map(st => ({
        ...st,
        basePoints: targetBasePoints,
        points: targetBasePoints,
        rewards: keepRecords ? (st.rewards || []) : [],
        violations: keepRecords ? (st.violations || []) : []
      }));
      const updatedClass = {
        ...(currentClass || {}),
        className: currentClass?.className || 'Lớp Chủ Nhiệm',
        schoolYear: currentClass?.schoolYear || '2026 - 2027',
        pointRules: {
          ...(currentClass?.pointRules || { rewardBonus: 10, violationDeduction: 5, topHonorsCount: 3 }),
          basePoints: targetBasePoints
        },
        students: updatedStudents,
        isCustomized: true,
        updatedAt: new Date().toISOString()
      };
      return StorageService.saveTeacherHomeroom(effectiveId, updatedClass);
    }

    try { localStorage.removeItem(key); } catch (e) {}
    return StorageService.getTeacherHomeroom(userId);
  },

  getAllHomeroomClassesForAdmin: () => {
    StorageService.init();
    const users = StorageService.getUsers();
    const result = [];
    users.forEach(u => {
      const classData = StorageService.getTeacherHomeroom(u.id);
      result.push({
        teacher: u,
        classData: classData
      });
    });
    return result;
  },

  // Universal 100% System Storage Backup & Restore Engine
  exportFullBackup: () => {
    StorageService.init();
    const backupObj = {
      systemName: "HỆ THỐNG HỖ TRỢ DẠY VÀ HỌC",
      version: '2.0.0',
      exportDate: new Date().toISOString(),
      allSystemKeys: {}
    };

    // Dynamically scan and capture 100% of ALL keys in browser localStorage
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        try {
          const rawVal = localStorage.getItem(key);
          backupObj.allSystemKeys[key] = JSON.parse(rawVal);
        } catch (e) {
          backupObj.allSystemKeys[key] = localStorage.getItem(key);
        }
      }
    }

    // Standardized explicit backups for structural safety
    backupObj.users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    backupObj.baseGames = JSON.parse(localStorage.getItem(BASE_GAMES_KEY) || '[]');
    backupObj.savedGames = JSON.parse(localStorage.getItem(SAVED_GAMES_KEY) || '[]');
    
    const jsonStr = JSON.stringify(backupObj, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `HeThongDayHoc_SaoLuuToanBoDuLieu_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  // Granular Homeroom Class JSON Export & Import Engine
  exportHomeroomBackup: (userId) => {
    StorageService.init();
    const effectiveId = StorageService.getEffectiveUserId(userId);
    const homeroom = StorageService.getTeacherHomeroom(effectiveId);
    const payload = {
      type: 'HOMEROOM_BACKUP',
      userId: effectiveId,
      exportDate: new Date().toISOString(),
      data: homeroom
    };
    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SaoLuu_LopChuNhiem_${effectiveId}_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  importHomeroomBackup: (userId, jsonStr) => {
    try {
      const parsed = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
      const data = parsed.data || parsed;
      if (!data || typeof data !== 'object' || !Array.isArray(data.students)) {
        throw new Error('Định dạng tệp sao lưu Lớp chủ nhiệm không hợp lệ!');
      }
      const effectiveId = StorageService.getEffectiveUserId(userId);
      StorageService.saveTeacherHomeroom(effectiveId, data);
      return { success: true, message: `Khôi phục thành công danh sách Lớp (${data.className || 'Chủ nhiệm'}) với ${data.students.length} học sinh!` };
    } catch (e) {
      return { success: false, message: e.message || 'Lỗi đọc tệp JSON lớp chủ nhiệm!' };
    }
  },

  // Granular Lecture Slides JSON Export & Import Engine
  exportSlidesBackup: (userId) => {
    StorageService.init();
    const effectiveId = StorageService.getEffectiveUserId(userId);
    const slides = StorageService.getLectureSlides(effectiveId);
    const payload = {
      type: 'SLIDES_BACKUP',
      userId: effectiveId,
      exportDate: new Date().toISOString(),
      data: slides
    };
    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SaoLuu_SlideBaiGiang_${effectiveId}_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  importSlidesBackup: (userId, jsonStr) => {
    try {
      const parsed = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
      const data = Array.isArray(parsed.data) ? parsed.data : (Array.isArray(parsed) ? parsed : []);
      if (!Array.isArray(data)) {
        throw new Error('Định dạng tệp sao lưu Slide bài giảng không hợp lệ!');
      }
      const effectiveId = StorageService.getEffectiveUserId(userId);
      StorageService.saveLectureSlides(effectiveId, data);
      return { success: true, message: `Khôi phục thành công ${data.length} Slide bài giảng!` };
    } catch (e) {
      return { success: false, message: e.message || 'Lỗi đọc tệp JSON Slide bài giảng!' };
    }
  },

  // Granular Games JSON Export & Import Engine
  exportGamesBackup: (userId) => {
    StorageService.init();
    const effectiveId = StorageService.getEffectiveUserId(userId);
    const games = StorageService.getTeacherSavedGames(effectiveId);
    const payload = {
      type: 'GAMES_BACKUP',
      userId: effectiveId,
      exportDate: new Date().toISOString(),
      data: games
    };
    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SaoLuu_KhoGame_${effectiveId}_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  importGamesBackup: (userId, jsonStr) => {
    try {
      const parsed = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
      const games = Array.isArray(parsed.data) ? parsed.data : (Array.isArray(parsed.savedGames) ? parsed.savedGames : (Array.isArray(parsed) ? parsed : []));
      if (!Array.isArray(games)) {
        throw new Error('Định dạng tệp sao lưu Kho Game không hợp lệ!');
      }
      const effectiveId = StorageService.getEffectiveUserId(userId);
      games.forEach(g => {
        if (g && typeof g === 'object') {
          StorageService.saveTeacherGame(effectiveId, { ...g, userId: effectiveId });
        }
      });
      return { success: true, message: `Khôi phục thành công ${games.length} bài Game cá nhân!` };
    } catch (e) {
      return { success: false, message: e.message || 'Lỗi đọc tệp JSON Kho Game!' };
    }
  },

  // Safety polyfill stub for backward compatibility
  createAutoBackupSnapshot: () => {
    console.log("Safe auto-backup stub");
  },

  importFullBackup: (jsonStr) => {
    try {
      const backupData = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
      if (!backupData) {
        throw new Error('Tệp sao lưu rỗng hoặc không đúng định dạng!');
      }

      // 1. Restore 100% of all system keys if using universal backup format
      if (backupData.allSystemKeys && typeof backupData.allSystemKeys === 'object') {
        Object.keys(backupData.allSystemKeys).forEach(key => {
          const val = backupData.allSystemKeys[key];
          if (typeof val === 'object') {
            localStorage.setItem(key, JSON.stringify(val));
          } else if (typeof val === 'string') {
            localStorage.setItem(key, val);
          }
        });
      }

      // 3. Fallback restore explicit structured keys for maximum compatibility
      if (backupData.users && Array.isArray(backupData.users)) {
        localStorage.setItem(USERS_KEY, JSON.stringify(backupData.users));
      }
      if (backupData.baseGames && Array.isArray(backupData.baseGames)) {
        localStorage.setItem(BASE_GAMES_KEY, JSON.stringify(backupData.baseGames));
      }
      if (backupData.savedGames && Array.isArray(backupData.savedGames)) {
        localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(backupData.savedGames));
      }
      if (backupData.homerooms && typeof backupData.homerooms === 'object') {
        Object.keys(backupData.homerooms).forEach(key => {
          const hVal = backupData.homerooms[key];
          localStorage.setItem(key, typeof hVal === 'object' ? JSON.stringify(hVal) : hVal);
        });
      }

      // 4. Sync games to IndexedDB & Cloud for resilient 24/7 storage
      if (backupData.savedGames && Array.isArray(backupData.savedGames)) {
        IDBStorageService.saveAllGames(backupData.savedGames).catch(() => {});
      }

      // Re-initialize memory cache
      StorageService.init();

      // Synchronize restored user data to Cloud DB 24/7
      const currentUser = StorageService.getCurrentUser();
      if (currentUser && currentUser.id) {
        const uId = currentUser.id;
        const uGames = StorageService.getTeacherSavedGames(uId);
        if (uGames.length > 0) CloudStorageService.saveUserPrivateCloudData(uId, 'saved_games', uGames).catch(() => {});
        const uClass = StorageService.getTeacherHomeroom(uId);
        if (uClass) CloudStorageService.saveUserPrivateCloudData(uId, 'homeroom', uClass).catch(() => {});
        const uSlides = StorageService.getLectureSlides(uId);
        if (uSlides.length > 0) CloudStorageService.saveUserPrivateCloudData(uId, 'slides', uSlides).catch(() => {});
        const uLinks = StorageService.getSKLWebLinks(uId);
        if (uLinks.length > 0) CloudStorageService.saveUserPrivateCloudData(uId, 'web_links', uLinks).catch(() => {});
      }

      return { success: true, message: 'Khôi phục toàn bộ 100% dữ liệu hệ thống thành công!' };
    } catch (err) {
      return { success: false, message: err.message || 'Lỗi khi đọc tệp sao lưu!' };
    }
  },

  // Fallback Aliases for Backward Compatibility
  getGames: () => StorageService.getBaseGames(),
  getSavedGames: (userId) => StorageService.getTeacherSavedGames(userId),
  saveGame: (gameData) => StorageService.addBaseGame(gameData),
  deleteGame: (gameId) => StorageService.deleteBaseGame(gameId),
  saveUserGame: (savedGameData) => StorageService.saveTeacherGame(savedGameData),
  deleteUserGame: (gameId) => StorageService.deleteTeacherGame(gameId),

  // Per-User Lecture Slides Storage
  getLectureSlides: (userId) => {
    StorageService.init();
    const effectiveId = StorageService.getEffectiveUserId(userId);
    const key = `gvd_user_slides_${effectiveId}`;
    let list = [];
    try {
      const data = localStorage.getItem(key);
      if (data !== null) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) {
          list = parsed;
        } else if (effectiveId === 'user_admin') {
          list = [...INITIAL_ADMIN_SLIDES];
        }
      } else if (effectiveId === 'user_admin') {
        list = [...INITIAL_ADMIN_SLIDES];
      }
    } catch (e) {}

    // Seamlessly ensure Bài 4: Liên minh Châu Âu is available for immediate viewing
    if (!list.some(s => s.id === 'slide_bai4_lienminhchauau')) {
      const bai4 = INITIAL_ADMIN_SLIDES.find(s => s.id === 'slide_bai4_lienminhchauau');
      if (bai4) {
        list = [bai4, ...list];
      }
    }

    return list;
  },

  saveLectureSlides: (userId, slides) => {
    StorageService.init();
    const effectiveId = StorageService.getEffectiveUserId(userId);
    const key = `gvd_user_slides_${effectiveId}`;
    try {
      const safeSlides = Array.isArray(slides) ? slides : [];
      localStorage.setItem(key, JSON.stringify(safeSlides));
      IDBStorageService.setItem(key, safeSlides).catch(() => {});
      CloudStorageService.saveUserPrivateCloudData(effectiveId, 'slides', safeSlides).catch(() => {});
      return true;
    } catch (e) {
      return false;
    }
  },

  // Per-User Grade Drive Folders Storage
  getGradeDriveFolders: (userId) => {
    StorageService.init();
    const effectiveId = StorageService.getEffectiveUserId(userId);
    const key = `gvd_user_grade_folders_${effectiveId}`;
    try {
      const data = localStorage.getItem(key);
      if (data !== null) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}

    if (effectiveId === 'user_admin') {
      return INITIAL_ADMIN_FOLDERS;
    }
    return [];
  },

  saveGradeDriveFolders: (userId, folders) => {
    StorageService.init();
    const effectiveId = StorageService.getEffectiveUserId(userId);
    const key = `gvd_user_grade_folders_${effectiveId}`;
    try {
      const safeFolders = Array.isArray(folders) ? folders : [];
      localStorage.setItem(key, JSON.stringify(safeFolders));
      IDBStorageService.setItem(key, safeFolders).catch(() => {});
      CloudStorageService.saveUserPrivateCloudData(effectiveId, 'grade_folders', safeFolders).catch(() => {});
      return true;
    } catch (e) {
      return false;
    }
  },

  // Per-User SKL Web Links Storage
  getSKLWebLinks: (userId) => {
    StorageService.init();
    const effectiveId = StorageService.getEffectiveUserId(userId);
    const key = `gvd_user_web_links_${effectiveId}`;
    try {
      const data = localStorage.getItem(key);
      if (data !== null) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}

    return INITIAL_SKL_WEB_LINKS;
  },

  saveSKLWebLinks: (userId, links) => {
    StorageService.init();
    const effectiveId = StorageService.getEffectiveUserId(userId);
    const key = `gvd_user_web_links_${effectiveId}`;
    try {
      const safeLinks = Array.isArray(links) ? links : [];
      localStorage.setItem(key, JSON.stringify(safeLinks));
      IDBStorageService.setItem(key, safeLinks).catch(() => {});
      CloudStorageService.saveUserPrivateCloudData(effectiveId, 'web_links', safeLinks).catch(() => {});
      return true;
    } catch (e) {
      return false;
    }
  },

  // Granular SKL Web Links JSON Export & Import Engine
  exportSKLWebLinksBackup: (userId) => {
    StorageService.init();
    const effectiveId = StorageService.getEffectiveUserId(userId);
    const links = StorageService.getSKLWebLinks(effectiveId);
    const payload = {
      type: 'WEB_LINKS_BACKUP',
      userId: effectiveId,
      exportDate: new Date().toISOString(),
      data: links
    };
    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SaoLuu_DiaChiWebSKL_${effectiveId}_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  importSKLWebLinksBackup: (userId, jsonStr) => {
    try {
      const parsed = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
      const data = Array.isArray(parsed.data) ? parsed.data : (Array.isArray(parsed) ? parsed : []);
      if (!Array.isArray(data)) {
        throw new Error('Định dạng tệp sao lưu Địa chỉ web không hợp lệ!');
      }
      const effectiveId = StorageService.getEffectiveUserId(userId);
      StorageService.saveSKLWebLinks(effectiveId, data);
      return { success: true, message: `Khôi phục thành công ${data.length} Địa chỉ web!` };
    } catch (e) {
      return { success: false, message: e.message || 'Lỗi đọc tệp JSON Địa chỉ web!' };
    }
  },

  // Full Initial Restorer Engine for Thầy Hảo Địa Lí (user_admin)
  restoreInitialDataForAdmin: () => {
    StorageService.init();
    const adminId = 'user_admin';

    // 1. Saved Games
    runtimeSavedGamesCache = [...INITIAL_SAVED_GAMES];
    try {
      localStorage.setItem(SAVED_GAMES_KEY, JSON.stringify(INITIAL_SAVED_GAMES));
      IDBStorageService.saveAllGames(INITIAL_SAVED_GAMES).catch(() => {});
      CloudStorageService.saveUserPrivateCloudData(adminId, 'saved_games', INITIAL_SAVED_GAMES).catch(() => {});
    } catch (e) {}

    // 2. Homeroom 12A1
    const homeroomKey = `gvd_homeroom_${adminId}`;
    const defaultHomeroom = StorageService.getTeacherHomeroom(adminId);
    try {
      localStorage.setItem(homeroomKey, JSON.stringify(defaultHomeroom));
      IDBStorageService.setItem(homeroomKey, defaultHomeroom).catch(() => {});
      CloudStorageService.saveUserPrivateCloudData(adminId, 'homeroom', defaultHomeroom).catch(() => {});
    } catch (e) {}

    // 3. Lecture Slides
    const slidesKey = `gvd_user_slides_${adminId}`;
    try {
      localStorage.setItem(slidesKey, JSON.stringify(INITIAL_ADMIN_SLIDES));
      IDBStorageService.setItem(slidesKey, INITIAL_ADMIN_SLIDES).catch(() => {});
      CloudStorageService.saveUserPrivateCloudData(adminId, 'slides', INITIAL_ADMIN_SLIDES).catch(() => {});
    } catch (e) {}

    // 4. Grade Folders
    const foldersKey = `gvd_user_grade_folders_${adminId}`;
    try {
      localStorage.setItem(foldersKey, JSON.stringify(INITIAL_ADMIN_FOLDERS));
      IDBStorageService.setItem(foldersKey, INITIAL_ADMIN_FOLDERS).catch(() => {});
      CloudStorageService.saveUserPrivateCloudData(adminId, 'grade_folders', INITIAL_ADMIN_FOLDERS).catch(() => {});
    } catch (e) {}

    return {
      games: INITIAL_SAVED_GAMES,
      slides: INITIAL_ADMIN_SLIDES,
      folders: INITIAL_ADMIN_FOLDERS,
      homeroom: defaultHomeroom
    };
  }
};
