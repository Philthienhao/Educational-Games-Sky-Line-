/* ==========================================================================
   ChemLab Studio 2.5D — Master Experiment Registry
   Aggregates ALL 108 KNTT GDPT 2018 Textbook Experiments (KHTN 8: 17, KHTN 9: 16, Hóa 10: 15, Hóa 11: 31, Hóa 12: 29)
   + 3 NOBOOK Classics (KMnO4→O2, Fe+O2, H2O Electrolysis) + 1 Free Sandbox = 112 Total
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});

  const BONUS_CLASSICS = [
    {
      id: 'o2_kmno4',
      topic: 'gas',
      grade: 'khtn8',
      lesson: 'Mở rộng (NOBOOK)',
      badge: { vi: 'KHTN 8 · Mở rộng', en: 'Sci 8 · Classic' },
      thumbType: 'o2_kmno4',
      title: { vi: 'Điều chế khí Oxygen từ KMnO₄ & thử tàn đóm đỏ', en: 'Prepare Oxygen Gas from KMnO₄ & Glowing Splint Test' },
      shortTitle: { vi: 'Điều chế O₂ từ KMnO₄', en: 'O₂ from KMnO₄' },
      summary: { vi: 'Nhiệt phân tinh thể KMnO₄ trong ống nghiệm trên giá sắt để giải phóng khí O₂ và thử tính chất duy trì sự cháy bằng que đóm còn tàn đỏ.', en: 'Heat KMnO₄ crystals clamped on an iron stand to generate O₂ gas and re-ignite a glowing wooden splint.' },
      steps: {
        vi: [
          'Quan sát hệ lắp ráp chuẩn SGK: ống nghiệm chứa KMnO₄ kẹp hơi chúc miệng có miếng bông chặn bụi, nút cao su nối ống dẫn khí vào bình thu O₂ úp ngược đẩy nước.',
          'Mở nắp đèn cồn, quẹt diêm châm lửa rồi đưa vào đun đáy ống nghiệm KMnO₄ → khí O₂ sủi bọt đẩy mực nước trong bình thu tụt dần!',
          'AN TOÀN QUAN TRỌNG: Rút đầu ống dẫn khí ra khỏi nước TRƯỚC khi đậy nắp tắt đèn cồn (tránh nước lạnh hút ngược làm vỡ ống nóng!), sau đó thử khí O₂ bằng que đóm còn tàn đỏ → bùng cháy sáng!'
        ],
        en: [
          'Inspect the standard setup: tilted KMnO₄ tube with cotton wool dust plug, rubber stopper, and delivery tube leading into the inverted water-displacement O₂ jar.',
          'Light the spirit lamp and heat KMnO₄ → O₂ bubbles displace water downward inside the collection jar!',
          'SAFETY RULE: Withdraw the delivery tube from water BEFORE capping the spirit lamp (to prevent cold-water suck-back!), then test O₂ with a glowing splint!'
        ]
      },
      equations: ['2KMnO₄ —t°→ K₂MnO₄ + MnO₂ + O₂↑'],
      phenomena: { vi: ['KMnO₄ tím đen phân hủy giải phóng khí O₂ đẩy nước trong bình thu tụt xuống và làm bùng cháy que đóm còn tàn đỏ.'], en: ['Purple-black KMnO₄ decomposes, evolving colorless O₂ that displaces water and reignites a glowing splint.'] },
      conclusion: { vi: 'Nhiệt phân KMnO₄ là phương pháp kinh điển điều chế O₂; thu khí bằng phương pháp đẩy nước do O₂ ít tan trong nước.', en: 'Thermal KMnO₄ decomposition generates O₂ collected over water due to low solubility.' },
      safety: { vi: 'Có miếng bông chặn bụi KMnO₄; luôn rút ống dẫn khí ra khỏi nước TRƯỚC khi tắt đèn cồn để tránh hút ngược vỡ ống!', en: 'Keep cotton plug in place and remove delivery tube before extinguishing the lamp to prevent suck-back!' },
      targetGoals: ['kmno4_decomp', 'splint_reignite'],
      reagents: ['KMnO4'],
      quickTools: ['spirit_lamp', 'matchbox', 'iron_stand', 'delivery_tube', 'test_tube', 'spatula', 'glowing_splint', 'o2_jar'],
      preset: {
        ironStands: [{ x: 130, y: 465, clampY: 295, armLength: 120, clampAngle: 0.14, hasTube: true, tubeSolid: 'KMnO4', tubeSolidAmt: 2 }],
        spiritLamps: [{ x: 250, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 65, y: 465 }],
        waterBaths: [{ x: 475, y: 465, mode: 'cold', temp: 25 }],
        gasJars: [{ x: 475, y: 448, gasType: 'O2', hasWaterCushion: false, inWaterTrough: true, emptyInitially: true }],
        deliveryTubes: [{ connectStandIdx: 0, connectJarIdx: 0 }],
        splints: [{ x: 375, y: 265 }],
        bottles: [{ chemId: 'KMnO4', x: 635, y: 465 }]
      }
    },

    {
      id: 'fe_o2_combustion',
      topic: 'gas',
      grade: 'khtn8',
      lesson: 'Mở rộng (NOBOOK)',
      badge: { vi: 'KHTN 8 · Mở rộng', en: 'Sci 8 · Classic' },
      thumbType: 'fe_o2_combustion',
      title: { vi: 'Đốt cháy dây sắt trong khí Oxygen (O₂) tinh khiết', en: 'Iron Wire Combustion in Pure Oxygen Gas' },
      shortTitle: { vi: 'Đốt dây sắt trong O₂', en: 'Iron Burning in O₂' },
      summary: { vi: 'Nung đỏ dây sắt xoắn trên đèn cồn rồi đưa vào bình khí O₂ → bắn chùm tia lửa sáng chói tạo hạt Fe₃O₄ rơi xuống lớp nước đáy bình.', en: 'Heat coiled iron wire red-hot and plunge into pure O₂ to watch dazzling golden sparks form Fe₃O₄.' },
      steps: {
        vi: [
          'Châm lửa đèn cồn bằng hộp diêm và mở nắp bình khí O₂.',
          'Hơ nóng đầu dây sắt xoắn trên ngọn lửa đèn cồn đến đỏ rực.',
          'Đưa nhanh dây sắt nóng đỏ vào bình O₂ → bắn chùm tia lửa sáng chói như pháo hoa!'
        ],
        en: [
          'Light the spirit lamp and uncover the O₂ jar.',
          'Heat the coiled iron wire red-hot.',
          'Lower into O₂ → brilliant shower of sparks and molten Fe₃O₄ droplets!'
        ]
      },
      equations: ['3Fe + 2O₂ —t°→ Fe₃O₄ (nâu đen)'],
      phenomena: { vi: ['Dây sắt cháy mãnh liệt bắn tia lửa sáng chói, hạt Fe₃O₄ nóng đỏ rơi xuống lớp nước bảo vệ đáy bình.'], en: ['Iron burns brilliantly showering bright sparks and dropping molten Fe₃O₄ into the water layer.'] },
      conclusion: { vi: 'Sắt cháy mạnh trong O₂ tinh khiết tạo oxit sắt từ Fe₃O₄.', en: 'Heated iron reacts vigorously with pure O₂ to form Fe₃O₄.' },
      safety: { vi: 'Luôn có lớp nước mỏng bảo vệ đáy bình khỏi hạt Fe₃O₄ nóng chảy.', en: 'Keep a protective water layer at the jar base.' },
      targetGoals: ['fe_o2_burn'],
      reagents: ['Fe'],
      quickTools: ['o2_jar', 'iron_wire', 'spirit_lamp', 'matchbox', 'glowing_splint'],
      preset: {
        spiritLamps: [{ x: 195, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 95, y: 465 }],
        gasJars: [{ x: 455, y: 465, gasType: 'O2', hasWaterCushion: true }],
        ironWires: [{ x: 325, y: 295, metal: 'Fe' }],
        splints: [{ x: 590, y: 360 }]
      }
    },

    {
      id: 'water_electrolysis',
      topic: 'electro',
      grade: 'khtn8',
      lesson: 'Mở rộng (NOBOOK)',
      badge: { vi: 'KHTN 8 · Mở rộng', en: 'Sci 8 · Classic' },
      thumbType: 'water_electrolysis',
      title: { vi: 'Điện phân nước — Thành phần hóa học của nước (H₂ : O₂ = 2 : 1)', en: 'Electrolysis of Water — 2:1 H₂ to O₂ Ratio' },
      shortTitle: { vi: 'Điện phân nước (2 : 1)', en: 'Water Electrolysis (2:1)' },
      summary: { vi: 'Dùng bộ điện phân nước nối nguồn điện DC để phân tích H₂O thành khí H₂ (cực âm) và O₂ (cực dương) theo đúng tỉ lệ thể tích 2 : 1.', en: 'Split H₂O with a DC supply into H₂ (cathode) and O₂ (anode) at an exact 2:1 volume ratio.' },
      steps: {
        vi: [
          'Nhấn nút ON trên Nguồn điện DC của bộ Hofmann 3 nhánh (có sẵn vài giọt chất điện li H₂SO₄/Na₂SO₄; có thể bấm tắt chất điện li để thấy nước cất thuần hầu như không điện phân!).',
          'Quan sát tỉ lệ thể tích khí luôn chính xác V(H₂ ở cực âm −) : V(O₂ ở cực dương +) = 2 : 1.',
          'Nhấn mở khóa van trên đỉnh ống H₂ hoặc O₂ rồi đưa Que đóm cháy (vào H₂ nghe tiếng "bụp") hoặc Que đóm còn tàn đỏ (vào O₂ bùng cháy rực) để kiểm chứng!'
        ],
        en: [
          'Turn ON DC power on the 3-limb Hofmann voltameter (toggle electrolyte H₂SO₄/Na₂SO₄ vs pure distilled water to see conductivity difference!).',
          'Observe the exact 2 : 1 gas volume ratio of H₂ (cathode −) to O₂ (anode +).',
          'Click the top stopcock valves and test with a burning splint (H₂ pops) or glowing ember (O₂ reignites)!'
        ]
      },
      equations: ['2H₂O —điện phân (ít H₂SO₄)→ 2H₂↑ (cực âm −) + O₂↑ (cực dương +)', 'V(H₂) : V(O₂) = 2 : 1'],
      phenomena: { vi: ['Khí H₂ (cực âm) luôn có thể tích gấp đúng 2 lần khí O₂ (cực dương); mở van thử H₂ cháy tiếng "bụp", thử O₂ làm bùng cháy tàn đóm đỏ!'], en: ['Cathode H₂ volume is strictly twice anode O₂; opening valves tests H₂ (pop) and O₂ (splint reignition)!'] },
      conclusion: { vi: 'Khẳng định thành phần định lượng và công thức hóa học của nước là H₂O.', en: 'Confirms water consists of hydrogen and oxygen in a 2:1 ratio (H₂O).' },
      safety: { vi: 'Tắt nguồn DC trước khi điều chỉnh dây dẫn; chỉ mở van từng ống khí một khi thử.', en: 'Turn DC power off before adjusting connections; open one stopcock at a time.' },
      targetGoals: ['electrolysis_on', 'electrolysis_ratio'],
      reagents: ['H2O'],
      quickTools: ['electrolysis', 'glowing_splint', 'spirit_lamp', 'matchbox'],
      preset: {
        electrolysisUnits: [{ x: 255, y: 465, mode: 'H2O', style: 'hofmann', hasElectrolyte: true, isOn: false, voltage: 9, h2Vol: 0, o2Vol: 0 }],
        splints: [{ x: 545, y: 315 }],
        matchboxes: [{ x: 515, y: 465 }],
        spiritLamps: [{ x: 630, y: 465, isOpen: false, isLit: false }]
      }
    }
  ];

  const SANDBOX_EXP = {
    id: 'sandbox',
    topic: 'all',
    grade: 'all',
    badge: { vi: 'TỰ DO', en: 'SANDBOX' },
    isSandbox: true,
    thumbType: 'sandbox',
    title: { vi: 'Phòng Thí Nghiệm Tự Do (Tự thiết kế & Lưu thí nghiệm)', en: 'Free Chemistry Sandbox (Design & Save Custom Labs)' },
    shortTitle: { vi: 'Phòng thí nghiệm tự do', en: 'Free Sandbox' },
    summary: { vi: 'Bàn thí nghiệm mở hoàn toàn với trọn bộ dụng cụ 2.5D và 65+ hóa chất GDPT 2018. Tự lắp ghép thí nghiệm mới và nhấn "Lưu" để lưu vào Thí nghiệm của tôi.', en: 'Open workbench with all 2.5D apparatus and 65+ KNTT reagents. Assemble custom labs and click Save.' },
    steps: {
      vi: [
        'Kéo bất kỳ hóa chất và dụng cụ nào từ Kho bên phải lên bàn thí nghiệm.',
        'Thực hiện phản ứng, đo pH, cân khối lượng, đun nóng, làm lạnh hoặc điện phân.',
        'Nhấn "💾 Lưu" để lưu bố cục thí nghiệm vào mục "Thí nghiệm của tôi".'
      ],
      en: [
        'Drag any reagent or apparatus from the right shelf onto the bench.',
        'Combine reagents, measure pH/mass, heat, cool, or electrolyze freely.',
        'Click "💾 Save" to add your custom experiment to "My Experiments".'
      ]
    },
    equations: ['Hỗ trợ toàn bộ phản ứng hóa học Vô cơ, Hữu cơ, Tốc độ, Cân bằng và Điện hóa chương trình GDPT 2018 (Lớp 8–12).'],
    phenomena: { vi: ['Mọi phản ứng bạn tạo ra sẽ tự động được ghi nhận vào tab Nhật ký quan sát.'], en: ['Every triggered reaction is logged automatically in Observation Log.'] },
    conclusion: { vi: 'Không gian thí nghiệm mở giúp giáo viên và học sinh sáng tạo bài thực hành trực quan.', en: 'An open sandbox for teaching demos and inquiry-based chemistry.' },
    safety: { vi: 'Đầy đủ quy tắc an toàn vật lý: hơ đều ống nghiệm trước khi đun tập trung, tắt đèn cồn bằng nắp đậy.', en: 'Full lab safety physics active.' },
    targetGoals: [],
    reagents: ['HCl', 'HCl_05', 'NaOH', 'NaOH_01', 'H2SO4_20', 'H2SO4_70', 'CuSO4', 'Zn', 'CaCO3', 'Glucose', 'I2_aq', 'Starch', 'KI'],
    quickTools: ['test_tube', 'beaker', 'erlenmeyer', 'erlenmeyer_x', 'grad_cylinder', 'tube_rack', 'burette', 'pipette', 'sep_funnel', 'tripod', 'calorimeter', 'stopwatch', 'butane_lighter', 'uv_lamp', 'dropper', 'spatula', 'forceps', 'stir_rod', 'wooden_clamp', 'iron_stand', 'delivery_tube', 'spirit_lamp', 'matchbox', 'water_bath', 'ice_bath', 'ph_meter', 'scale', 'conductivity', 'electrolysis', 'lemon_cell', 'wash_bottle', 'filter_paper', 'cobalt_glass', 'ph_chart', 'thermometer'],
    preset: {
      racks: [{ x: 185, y: 465, slots: 2, tubes: [true, true] }],
      tools: [{ type: 'dropper', x: 350, y: 245 }, { type: 'spatula', x: 420, y: 245 }]
    }
  };

  const EXPERIMENTS = [].concat(
    NS.EXP_KHTN8 || [],
    NS.EXP_KHTN9 || [],
    NS.EXP_HOA10 || [],
    NS.EXP_HOA11 || [],
    NS.EXP_HOA12 || [],
    BONUS_CLASSICS,
    [SANDBOX_EXP]
  );

  const EXPERIMENT_MAP = {};
  EXPERIMENTS.forEach((e) => { EXPERIMENT_MAP[e.id] = e; });

  NS.EXPERIMENTS = EXPERIMENTS;
  NS.EXPERIMENT_MAP = EXPERIMENT_MAP;
})(window);
