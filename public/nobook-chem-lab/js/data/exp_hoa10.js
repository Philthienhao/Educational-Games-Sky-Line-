/* ==========================================================================
   ChemLab Studio 2.5D — Hóa học 10 (Kết nối tri thức với cuộc sống)
   Đầy đủ 15 thí nghiệm SGK (Bài 6, 7, 11, 15, 17, 19, 21, 22)
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});

  const EXP_HOA10 = [
    {
      id: 'h10_b6_na_mg_water',
      topic: 'metal',
      grade: 'hoa10',
      lesson: 'Bài 6 (tr. 38)',
      badge: { vi: 'Hóa 10 · Bài 6', en: 'Chem 10 · L6' },
      thumbType: 'na_water_phenolphthalein',
      title: { vi: 'So sánh tính kim loại của Sodium (Na) và Magnesium (Mg) với nước', en: 'Compare Metallic Character of Na vs Mg in Water (Period 3 Trend)' },
      shortTitle: { vi: 'So sánh tính kim loại Na & Mg', en: 'Na vs Mg Reactivity' },
      summary: { vi: 'Thả Na vào chậu nước có Phenolphthalein (phản ứng mãnh liệt, hồng đậm ngay) và Mg vào ống nước (hầu như không phản ứng ở nhiệt độ thường).', en: 'Compare vigorous reaction of Na in water + phenolphthalein against negligible cold-water reaction of Mg.' },
      steps: {
        vi: [
          'Nhỏ Phenolphthalein vào chậu nước cất và ống nghiệm nước cất.',
          'Thả mẩu Na vào chậu nước → Na nóng chảy chạy tròn, sủi khí H₂ mạnh, nước hóa hồng đậm ngay lập tức.',
          'Thả dải Mg vào ống nghiệm chứa nước lạnh → hầu như chưa phản ứng ở 25°C (khi đun nóng mới hóa hồng rất nhạt).'
        ],
        en: [
          'Add phenolphthalein to the water trough and test tube.',
          'Drop Na into the trough → vigorous fizzing and vivid pink immediately.',
          'Add Mg to the cold water tube → virtually no reaction at 25°C.'
        ]
      },
      equations: ['2Na + 2H₂O → 2NaOH + H₂↑ (mãnh liệt)', 'Mg + 2H₂O (thường) → rất chậm'],
      phenomena: { vi: ['Na phản ứng dữ dội làm hồng đậm dung dịch ngay; Mg hầu như không sủi bọt ở nhiệt độ thường.'], en: ['Na reacts violently turning the bath bright pink; Mg barely reacts at room temp.'] },
      conclusion: { vi: 'Trong cùng chu kì 3 theo chiều tăng điện tích hạt nhân (Na → Mg), tính kim loại giảm dần.', en: 'Across Period 3 from Na to Mg, metallic character decreases.' },
      safety: { vi: 'Chỉ lấy mẩu Na nhỏ bằng hạt đậu.', en: 'Use only a pea-sized piece of sodium.' },
      targetGoals: ['na_water', 'na_water_pink'],
      reagents: ['Na', 'Mg', 'H2O', 'Phenolphthalein'],
      quickTools: ['cold_trough', 'test_tube', 'tube_rack', 'forceps', 'filter_paper', 'spirit_lamp', 'matchbox', 'wooden_clamp', 'dropper'],
      preset: {
        racks: [{ x: 90, y: 465, slots: 2, tubes: [true, false] }],
        waterBaths: [{ x: 255, y: 465, mode: 'cold', temp: 25 }],
        spiritLamps: [{ x: 395, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 470, y: 465 }],
        accessories: [{ type: 'filter_paper', x: 410, y: 345 }],
        bottles: [
          { chemId: 'Na', x: 545, y: 465 },
          { chemId: 'Mg', x: 615, y: 465 },
          { chemId: 'Phenolphthalein', x: 545, y: 345 },
          { chemId: 'H2O', x: 615, y: 345 }
        ],
        tools: [{ type: 'forceps', x: 320, y: 240 }, { type: 'dropper', x: 385, y: 240 }, { type: 'wooden_clamp', x: 475, y: 240 }]
      }
    },

    {
      id: 'h10_b6_cl2_ki',
      topic: 'gas',
      grade: 'hoa10',
      lesson: 'Bài 6 (tr. 38)',
      badge: { vi: 'Hóa 10 · Bài 6', en: 'Chem 10 · L6' },
      thumbType: 'halogen_displacement',
      title: { vi: 'So sánh tính phi kim của Chlorine (Cl₂) và Iodine (I₂) qua dd KI', en: 'Compare Nonmetallic Strength of Cl₂ vs I₂ (Cl₂ Water + KI)' },
      shortTitle: { vi: 'Nước Cl₂ + dd KI (Nhóm VIIA)', en: 'Cl₂ Water + KI' },
      summary: { vi: 'Nhỏ nước Chlorine vào dung dịch KI không màu → Cl₂ đẩy I₂ ra làm dung dịch chuyển sang màu vàng nâu đậm (thêm hồ tinh bột hóa xanh tím).', en: 'Add chlorine water to colorless KI solution → Cl₂ displaces dark brown I₂ (turns blue-violet with starch).' },
      steps: {
        vi: [
          'Nhỏ dung dịch KI/NaI không màu vào ống nghiệm trên giá đỡ.',
          'Nhỏ vài giọt nước Chlorine (Cl₂) vào ống nghiệm → dung dịch chuyển sang màu nâu đỏ/vàng nâu của I₂ tự do.',
          'Nhỏ thêm vài giọt Hồ tinh bột để khẳng định sự có mặt của I₂ (hóa xanh tím đậm).'
        ],
        en: [
          'Dispense colorless KI/NaI solution into a test tube.',
          'Add chlorine water → solution turns amber-brown as free I₂ is displaced.',
          'Add starch solution to confirm free I₂ via deep blue-violet color.'
        ]
      },
      equations: ['Cl₂ + 2KI → 2KCl + I₂ (màu vàng nâu)'],
      phenomena: { vi: ['Dung dịch không màu chuyển sang màu vàng nâu do sinh ra I₂; nhỏ thêm hồ tinh bột hóa xanh tím đậm.'], en: ['Colorless KI turns amber-brown from displaced I₂; starch turns it deep blue-violet.'] },
      conclusion: { vi: 'Trong nhóm VIIA từ trên xuống dưới, tính phi kim giảm dần (Cl₂ mạnh hơn I₂).', en: 'Down Group 17, nonmetallic oxidizing power decreases (Cl₂ > I₂).' },
      safety: { vi: 'Đậy kín nút lọ nước Chlorine sau khi lấy mẫu.', en: 'Recap chlorine water promptly.' },
      targetGoals: ['halogen_i2'],
      reagents: ['KI', 'Cl2_aq', 'Starch'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 155, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [
          { chemId: 'KI', x: 400, y: 465 },
          { chemId: 'Cl2_aq', x: 495, y: 465 },
          { chemId: 'Starch', x: 590, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 350, y: 245 }, { type: 'dropper', x: 420, y: 245 }]
      }
    },

    {
      id: 'h10_b7_na2co3_hno3',
      topic: 'acid_base',
      grade: 'hoa10',
      lesson: 'Bài 7 (tr. 41)',
      badge: { vi: 'Hóa 10 · Bài 7', en: 'Chem 10 · L7' },
      thumbType: 'co2_prep_limewater',
      title: { vi: 'Phản ứng của muối Na₂CO₃ với dung dịch HNO₃ loãng (So sánh tính acid)', en: 'Reaction of Na₂CO₃ with Dilute HNO₃ (Periodic Acid Strength)' },
      shortTitle: { vi: 'dd Na₂CO₃ + dd HNO₃ loãng', en: 'Na₂CO₃ + Dilute HNO₃' },
      summary: { vi: 'Nhỏ từng giọt dd Na₂CO₃ vào ống nghiệm chứa dd HNO₃ loãng → sủi bọt khí CO₂ không màu mạnh mẽ, chứng minh HNO₃ là acid mạnh hơn H₂CO₃.', en: 'Add Na₂CO₃ dropwise into dilute HNO₃ to observe vigorous CO₂ evolution, proving HNO₃ > H₂CO₃.' },
      steps: {
        vi: [
          'Nhỏ dung dịch HNO₃ loãng vào ống nghiệm trên giá đỡ.',
          'Dùng ống hút nhỏ từng giọt dung dịch Na₂CO₃ vào ống nghiệm chứa HNO₃.',
          'Quan sát bọt khí CO₂ không màu sủi lên ngay lập tức.'
        ],
        en: [
          'Dispense dilute HNO₃ into a test tube.',
          'Add Na₂CO₃ solution dropwise.',
          'Observe immediate colorless CO₂ effervescence.'
        ]
      },
      equations: ['Na₂CO₃ + 2HNO₃ → 2NaNO₃ + H₂O + CO₂↑'],
      phenomena: { vi: ['Xuất hiện dòng bọt khí CO₂ không màu thoát ra mạnh ngay khi hai dung dịch tiếp xúc.'], en: ['Brisk colorless CO₂ bubbles erupt immediately upon mixing.'] },
      conclusion: { vi: 'Theo chiều từ trái sang phải trong chu kì 2 (C → N), tính acid của hydroxide tăng (H₂CO₃ < HNO₃).', en: 'Across Period 2 from C to N, oxoacid strength increases (H₂CO₃ < HNO₃).' },
      safety: { vi: 'Tránh để dung dịch HNO₃ dính vào da.', en: 'Avoid skin contact with HNO₃.' },
      targetGoals: ['carbonate_acid_aq'],
      reagents: ['Na2CO3_aq', 'HNO3'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 170, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [{ chemId: 'HNO3', x: 425, y: 465 }, { chemId: 'Na2CO3_aq', x: 535, y: 465 }],
        tools: [{ type: 'dropper', x: 360, y: 245 }, { type: 'dropper', x: 430, y: 245 }]
      }
    },

    {
      id: 'h10_b11_conductivity',
      topic: 'electro',
      grade: 'hoa10',
      lesson: 'Bài 11 (tr. 54)',
      badge: { vi: 'Hóa 10 · Bài 11', en: 'Chem 10 · L11' },
      thumbType: 'conductivity',
      title: { vi: 'Thử tính dẫn điện của hợp chất ion & cộng hóa trị (Muối ăn khan, dd NaCl, Nước đường)', en: 'Electrical Conductivity Test (Dry NaCl, Aqueous NaCl vs Sucrose)' },
      shortTitle: { vi: 'Thử tính dẫn điện hợp chất', en: 'Conductivity Tester' },
      summary: { vi: 'Nhúng hai điện cực của dụng cụ thử dẫn điện lần lượt vào muối ăn khan, dung dịch nước đường (đèn tắt) và dung dịch muối ăn NaCl bão hòa (đèn sáng rực).', en: 'Dip conductivity probes into solid NaCl, sucrose solution (bulb OFF), and aqueous NaCl (bulb glows bright!).' },
      steps: {
        vi: [
          'Kéo bộ thử dẫn điện 6V DC nhúng hai điện cực lần lượt vào 5 cốc mẫu riêng: Nước cất, Đường (Saccharose), Muối ăn khan (đèn TẮT), Giấm ăn CH₃COOH (đèn SÁNG MỜ — điện li yếu) và dd NaCl (đèn SÁNG MẠNH — điện li mạnh)!',
          'Nhúng tráng điện cực qua Bình tia nước cất và thấm khô trên Giấy thấm trước khi thử mẫu Muối ăn khan (tránh hơi ẩm gây nhiễu!).',
          'Giải thích: hợp chất ion dẫn điện khi hòa tan tạo ion tự do; hợp chất cộng hóa trị không phân cực không dẫn điện.'
        ],
        en: [
          'Dip the 6V DC conductivity probes into the 5 sample beakers: Distilled H₂O, Sucrose, Dry NaCl (bulb OFF), Vinegar CH₃COOH (dim glow — weak electrolyte), and aq. NaCl (bright glow — strong electrolyte)!',
          'Rinse probes and blot dry on filter paper before testing dry NaCl crystals!',
          'Explain conductivity via mobile ions in solution.'
        ]
      },
      equations: ['NaCl (rắn): ion cố định → không dẫn điện', 'CH₃COOH (dd): điện li yếu → đèn sáng mờ', 'NaCl (dd) → Na⁺ + Cl⁻ (ion tự do) → đèn sáng rực'],
      phenomena: { vi: ['Đèn tắt ở NaCl khan, nước cất và nước đường; sáng mờ ở giấm ăn (CH₃COOH); sáng rực ở dung dịch NaCl!'], en: ['Bulb stays off in dry NaCl, water, and sucrose; glows dimly in vinegar; shines brightly in aqueous NaCl!'] },
      conclusion: { vi: 'Hợp chất ion dẫn điện mạnh trong dung dịch nhờ ion tự do; chất điện li yếu dẫn điện kém; hợp chất không điện li không dẫn điện.', en: 'Strong ionic electrolytes conduct brightly, weak electrolytes dimly, and nonelectrolytes not at all.' },
      safety: { vi: 'Không nhúng điện cực vào lọ gốc; lau khô điện cực trên giấy thấm khi chuyển sang muối khan.', en: 'Never probe stock bottles; blot electrodes dry before testing dry salt.' },
      targetGoals: ['cond_light_on'],
      reagents: ['NaCl_sat', 'Saccharose', 'NaCl_s', 'CH3COOH', 'H2O'],
      quickTools: ['conductivity', 'beaker', 'wash_bottle', 'filter_paper'],
      preset: {
        beakers: [
          { x: 95, y: 465, maxMl: 100, label: 'Đường', liquidVol: 60, reagents: { Saccharose: 8 }, liquidRGBA: [224, 240, 252, 0.28] },
          { x: 185, y: 465, maxMl: 100, label: 'NaCl khan', liquidVol: 0, solids: ['NaCl_s', 'NaCl_s', 'NaCl_s'] },
          { x: 275, y: 465, maxMl: 100, label: 'Giấm', liquidVol: 60, reagents: { CH3COOH: 8 }, liquidRGBA: [232, 244, 254, 0.24] },
          { x: 365, y: 465, maxMl: 100, label: 'dd NaCl', liquidVol: 60, reagents: { NaCl_sat: 8 }, liquidRGBA: [220, 242, 255, 0.28] },
          { x: 455, y: 465, maxMl: 100, label: 'H₂O cất', liquidVol: 60, reagents: { H2O: 8 }, liquidRGBA: [216, 240, 255, 0.22] }
        ],
        accessories: [
          { type: 'filter_paper', x: 560, y: 465 },
          { type: 'wash_bottle', x: 645, y: 465 }
        ],
        instruments: [{ type: 'conductivity', x: 275, y: 235 }]
      }
    },

    {
      id: 'h10_b15_redox',
      topic: 'metal',
      grade: 'hoa10',
      lesson: 'Bài 15 (tr. 73)',
      badge: { vi: 'Hóa 10 · Bài 15', en: 'Chem 10 · L15' },
      thumbType: 'metal_salt_displacement',
      title: { vi: 'Phản ứng oxi hóa – khử: Xác định chất oxi hóa, chất khử (Fe + CuSO₄ & Fe + H₂SO₄)', en: 'Redox Reactions: Identify Oxidizing & Reducing Agents (Fe + CuSO₄, H₂SO₄)' },
      shortTitle: { vi: 'Phản ứng oxi hóa – khử', en: 'Redox: Fe + CuSO₄/H₂SO₄' },
      summary: { vi: 'Thực hiện 2 phản ứng oxi hóa – khử kinh điển của sắt (chất khử) với CuSO₄ và H₂SO₄ loãng để theo dõi sự thay đổi số oxi hóa.', en: 'Observe iron acting as a reducing agent in CuSO₄ (copper plating) and dilute H₂SO₄ (H₂ evolution).' },
      steps: {
        vi: [
          'Ống (1): Nhỏ dd CuSO₄ rồi thả mảnh Fe → đồng đỏ bám trên Fe, xanh lam nhạt dần.',
          'Ống (2): Nhỏ dd H₂SO₄ loãng rồi thả mảnh Fe → sủi bọt khí H₂ không màu, dung dịch lục nhạt.',
          'Xác định vai trò: Fe (0 → +2) là chất khử; Cu²⁺ (+2 → 0) và H⁺ (+1 → 0) là chất oxi hóa.'
        ],
        en: [
          'Tube 1: Add CuSO₄ + Fe → reddish Cu coats Fe.',
          'Tube 2: Add dilute H₂SO₄ + Fe → H₂ gas bubbles form.',
          'Identify Fe as the reducing agent and Cu²⁺/H⁺ as oxidizing agents.'
        ]
      },
      equations: ['Fe⁰ + Cu⁺²SO₄ → Fe⁺²SO₄ + Cu⁰↓', 'Fe⁰ + H₂⁺¹SO₄ → Fe⁺²SO₄ + H₂⁰↑'],
      phenomena: { vi: ['Ống (1) xuất hiện lớp Cu màu đỏ bám trên Fe; ống (2) sủi bọt khí H₂ không màu.'], en: ['Red copper deposits on Fe in tube 1; colorless H₂ evolves in tube 2.'] },
      conclusion: { vi: 'Phản ứng oxi hóa – khử là phản ứng có sự chuyển electron giữa các chất, làm thay đổi số oxi hóa.', en: 'Redox reactions involve electron transfer and changes in oxidation numbers.' },
      safety: { vi: 'Đậy nắp các lọ acid và muối sau khi lấy mẫu.', en: 'Recap bottles promptly.' },
      targetGoals: ['fe_cuso4', 'fe_acid'],
      reagents: ['Fe_nail', 'Fe', 'CuSO4', 'H2SO4'],
      quickTools: ['test_tube', 'tube_rack', 'dropper', 'forceps', 'spatula'],
      preset: {
        racks: [{ x: 145, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [
          { chemId: 'Fe_nail', x: 365, y: 465 },
          { chemId: 'Fe', x: 440, y: 465 },
          { chemId: 'CuSO4', x: 520, y: 465 },
          { chemId: 'H2SO4', x: 600, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 335, y: 245 }, { type: 'forceps', x: 400, y: 245 }, { type: 'spatula', x: 465, y: 245 }]
      }
    },

    {
      id: 'h10_b17_enthalpy_neutral',
      topic: 'kinetics',
      grade: 'hoa10',
      lesson: 'Bài 17 (tr. 82)',
      badge: { vi: 'Hóa 10 · Bài 17', en: 'Chem 10 · L17' },
      thumbType: 'neutralization_titration',
      title: { vi: 'Biến thiên Enthalpy: Theo dõi sự tăng nhiệt độ của phản ứng trung hòa HCl + NaOH', en: 'Enthalpy Change: Temperature Rise During HCl + NaOH Neutralization' },
      shortTitle: { vi: 'Nhiệt phản ứng trung hòa', en: 'Enthalpy of Neutralization' },
      summary: { vi: 'Trộn dung dịch HCl và NaOH rồi theo dõi nhiệt độ tăng rõ rệt từ 25°C lên ~29°C — minh chứng trực quan cho phản ứng tỏa nhiệt (ΔrH < 0).', en: 'Mix HCl and NaOH and observe the measurable exothermic temperature increase (ΔH < 0).' },
      steps: {
        vi: [
          'Nhỏ dung dịch HCl và NaOH vào Nhiệt lượng kế cách nhiệt (nhiệt kế hiển thị chính xác 0,1°C) và khuấy nhẹ bằng đũa thủy tinh.',
          'Quan sát cột nhiệt kế tăng mượt tỉ lệ thuận với lượng chất phản ứng (ΔT > 0 → ΔrH° = −57,3 kJ/mol < 0, phản ứng tỏa nhiệt)!',
          'Thử đối chứng phản ứng thu nhiệt: xúc bột NH₄Cl vào nhiệt lượng kế chứa nước cất H₂O → nhiệt độ GIẢM rõ rệt (ΔT < 0, ΔrH > 0)!'
        ],
        en: [
          'Dispense HCl and NaOH into the insulated foam calorimeter (0.1°C precision thermometer) and stir gently.',
          'Watch the temperature rise smoothly proportional to limiting moles (ΔT > 0 → exothermic ΔrH° = −57.3 kJ/mol)!',
          'Optional endothermic contrast: dissolve solid NH₄Cl in water inside a calorimeter → temperature DROPS visibly (ΔT < 0, ΔrH > 0)!'
        ]
      },
      equations: ['HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)   ΔrH°₂₉₈ ≈ −57,3 kJ/mol < 0 (Tỏa nhiệt)', 'NH₄Cl(s) + H₂O → NH₄⁺(aq) + Cl⁻(aq)   ΔrH > 0 (Thu nhiệt, T giảm)'],
      phenomena: { vi: ['Khi trộn HCl + NaOH trong nhiệt lượng kế, nhiệt độ tăng mượt (+3 đến +6°C); khi hòa tan NH₄Cl trong nước, nhiệt độ giảm xuống dưới 20°C!'], en: ['HCl + NaOH smoothly warms the calorimeter (+3 to +6°C); dissolving NH₄Cl cools the solution below 20°C!'] },
      conclusion: { vi: 'Nhiệt lượng kế đo trực tiếp biến thiên nhiệt độ ΔT để phân biệt phản ứng tỏa nhiệt (ΔrH < 0) và thu nhiệt (ΔrH > 0).', en: 'Calorimetry directly measures ΔT to distinguish exothermic (ΔH < 0) and endothermic (ΔH > 0) processes.' },
      safety: { vi: 'Đậy nắp nhiệt lượng kế và khuấy nhẹ để hạn chế thất thoát nhiệt ra môi trường.', en: 'Keep calorimeter insulated and stir gently to minimize heat loss.' },
      targetGoals: ['neutral_exothermic'],
      reagents: ['HCl', 'NaOH', 'H2O', 'NH4Cl_s'],
      quickTools: ['calorimeter', 'stir_rod', 'dropper', 'spatula'],
      preset: {
        calorimeters: [{ x: 185, y: 465 }],
        bottles: [
          { chemId: 'HCl', x: 355, y: 465 },
          { chemId: 'NaOH', x: 435, y: 465 },
          { chemId: 'H2O', x: 515, y: 465 },
          { chemId: 'NH4Cl_s', x: 595, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 335, y: 245 }, { type: 'spatula', x: 400, y: 245 }, { type: 'stir_rod', x: 465, y: 245 }]
      }
    },

    {
      id: 'h10_b19_thiosulfate_conc',
      topic: 'kinetics',
      grade: 'hoa10',
      lesson: 'Bài 19 (tr. 95)',
      badge: { vi: 'Hóa 10 · Bài 19', en: 'Chem 10 · L19' },
      thumbType: 'salt_double_displacement',
      title: { vi: 'Ảnh hưởng nồng độ đến tốc độ phản ứng (Na₂S₂O₃ 0,05M / 0,1M / 0,3M + H₂SO₄)', en: 'Rate vs Concentration: Sodium Thiosulfate + H₂SO₄ Clock Reaction' },
      shortTitle: { vi: 'Tốc độ: Na₂S₂O₃ + H₂SO₄', en: 'Thiosulfate Clock Reaction' },
      summary: { vi: 'Rót H₂SO₄ vào 3 bình tam giác đặt trên giấy trắng vẽ chữ X đen chứa Na₂S₂O₃ 0,05 M, 0,10 M và 0,30 M → bấm đồng hồ đo thời gian kết tủa lưu huỳnh vàng đục che khuất hoàn toàn chữ X!', en: 'React H₂SO₄ with 0.05 M, 0.10 M, and 0.30 M Na₂S₂O₃ in 3 Erlenmeyer flasks over black X marks and time how fast cloudy yellow sulfur obscures each X!' },
      steps: {
        vi: [
          'Nhỏ lần lượt Na₂S₂O₃ 0,05 M vào bình tam giác (1), 0,10 M vào bình (2) và 0,30 M vào bình (3) đặt trên tờ giấy vẽ chữ X đen.',
          'Bấm Đồng hồ bấm giờ (BẤM) và nhỏ lượng bằng nhau dd H₂SO₄ loãng vào từng bình tam giác.',
          'Quan sát thời gian dấu chữ X đen biến mất dưới lớp kết tủa S vàng đục: t(0,30 M) < t(0,10 M) < t(0,05 M)!'
        ],
        en: [
          'Add 0.05 M, 0.10 M, and 0.30 M Na₂S₂O₃ into the three Erlenmeyer flasks resting on black X marks.',
          'Start the Stopwatch and dispense equal volumes of dilute H₂SO₄ into each flask.',
          'Record the time until each black X mark disappears beneath cloudy yellow sulfur: t(0.30 M) < t(0.10 M) < t(0.05 M)!'
        ]
      },
      equations: ['Na₂S₂O₃ + H₂SO₄ → Na₂SO₄ + S↓ (vàng đục che khuất chữ X) + SO₂↑ + H₂O'],
      phenomena: { vi: ['Kết tủa lưu huỳnh màu vàng sữa che mờ dần rồi khuất hẳn dấu chữ X đen: bình 0,30 M mất dấu X nhanh nhất, bình 0,05 M chậm nhất.'], en: ['Cloudy yellow sulfur progressively hides the black X mark fastest in 0.30 M and slowest in 0.05 M.'] },
      conclusion: { vi: 'Nồng độ chất phản ứng càng cao thì thời gian phản ứng càng ngắn → tốc độ phản ứng (v ∝ 1/t) càng lớn.', en: 'Higher concentration shortens reaction time, proving reaction rate (v ∝ 1/t) increases with concentration.' },
      safety: { vi: 'Phản ứng sinh lượng nhỏ khí SO₂ có mùi hắc, không ngửi trực tiếp miệng bình.', en: 'Avoid inhaling small amounts of evolved SO₂.' },
      targetGoals: ['thiosulfate_sulfur'],
      reagents: ['Na2S2O3_005', 'Na2S2O3_01', 'Na2S2O3_03', 'H2SO4'],
      quickTools: ['erlenmeyer_x', 'stopwatch', 'dropper'],
      preset: {
        beakers: [
          { x: 96, y: 465, kind: 'erlenmeyer', maxMl: 100, hasXMark: true, hasWhitePaper: true, label: '0,05 M' },
          { x: 206, y: 465, kind: 'erlenmeyer', maxMl: 100, hasXMark: true, hasWhitePaper: true, label: '0,10 M' },
          { x: 316, y: 465, kind: 'erlenmeyer', maxMl: 100, hasXMark: true, hasWhitePaper: true, label: '0,30 M' }
        ],
        stopwatches: [{ x: 206, y: 155 }],
        bottles: [
          { chemId: 'Na2S2O3_005', x: 430, y: 465 },
          { chemId: 'Na2S2O3_01', x: 500, y: 465 },
          { chemId: 'Na2S2O3_03', x: 570, y: 465 },
          { chemId: 'H2SO4', x: 640, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 390, y: 245 }, { type: 'dropper', x: 455, y: 245 }]
      }
    },

    {
      id: 'h10_b19_mg_water_temp',
      topic: 'kinetics',
      grade: 'hoa10',
      lesson: 'Bài 19 (tr. 97)',
      badge: { vi: 'Hóa 10 · Bài 19', en: 'Chem 10 · L19' },
      thumbType: 'oxide_acid_heating',
      title: { vi: 'Ảnh hưởng nhiệt độ đến tốc độ phản ứng (Mg + H₂O lạnh vs nóng có PP)', en: 'Rate vs Temperature: Magnesium in Cold vs Hot Water (+ Phenolphthalein)' },
      shortTitle: { vi: 'Tốc độ: Mg + H₂O (Lạnh/Nóng)', en: 'Mg + Cold vs Hot Water' },
      summary: { vi: 'So sánh 2 ống chứa Mg + nước cất + Phenolphthalein: ở 25°C gần như không đổi màu, khi đun nóng (hoặc ngâm nước nóng 72°C) sủi khí H₂ và hóa hồng rõ rệt.', en: 'Mg + water + phenolphthalein stays colorless at 25°C but bubbles H₂ and turns pink when warmed.' },
      steps: {
        vi: [
          'Cho nước cất, 1–2 giọt Phenolphthalein và mảnh Mg vào cả 2 ống (1) và (2).',
          'Giữ ống (1) ở nhiệt độ phòng; đặt ống (2) vào Chậu nước nóng 72°C (hoặc hơ nóng nhẹ trên đèn cồn).',
          'Quan sát ống (2) sủi bọt khí H₂ nhỏ và dung dịch chuyển sang màu hồng (do tạo Mg(OH)₂), trong khi ống (1) không đổi màu.'
        ],
        en: [
          'Add water, phenolphthalein, and Mg to tubes 1 and 2.',
          'Keep tube 1 at 25°C and warm tube 2 in the 72°C water bath.',
          'Observe H₂ bubbles and pink color develop in tube 2 while tube 1 stays colorless.'
        ]
      },
      equations: ['Mg + 2H₂O —t°→ Mg(OH)₂ (làm hồng PP) + H₂↑'],
      phenomena: { vi: ['Ống (1) lạnh không có hiện tượng rõ; ống (2) đun nóng sủi bọt khí H₂ và chuyển màu hồng cánh sen.'], en: ['Heated tube 2 evolves fine H₂ bubbles and turns pink, whereas cold tube 1 remains unchanged.'] },
      conclusion: { vi: 'Tăng nhiệt độ làm tăng số phân tử đạt năng lượng hoạt hóa nên tốc độ phản ứng tăng mạnh.', en: 'Increasing temperature raises the fraction of molecules exceeding activation energy.' },
      safety: { vi: 'Dùng chậu nước nóng 72°C để gia nhiệt an toàn hoặc hơ đều nếu dùng đèn cồn.', en: 'Use the 72°C hot-water bath for safe heating.' },
      targetGoals: ['mg_hot_water'],
      reagents: ['Mg', 'H2O', 'Phenolphthalein'],
      quickTools: ['water_bath', 'test_tube', 'tube_rack', 'dropper', 'spatula'],
      preset: {
        racks: [{ x: 105, y: 465, slots: 2, tubes: [true, true] }],
        accessories: [{ type: 'thermometer', x: 195, y: 430, readingTemp: 25 }],
        waterBaths: [{ x: 315, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'Mg', x: 475, y: 465 },
          { chemId: 'H2O', x: 550, y: 465 },
          { chemId: 'Phenolphthalein', x: 625, y: 465 }
        ],
        tools: [{ type: 'spatula', x: 395, y: 245 }, { type: 'dropper', x: 465, y: 245 }]
      }
    },

    {
      id: 'h10_b19_surface_caco3',
      topic: 'kinetics',
      grade: 'hoa10',
      lesson: 'Bài 19 (tr. 98)',
      badge: { vi: 'Hóa 10 · Bài 19', en: 'Chem 10 · L19' },
      thumbType: 'co2_prep_limewater',
      title: { vi: 'Nghiên cứu ảnh hưởng diện tích bề mặt (Đá vôi viên vs đập nhỏ + HCl 0,5 M)', en: 'Surface Area Effect: Lump vs Powdered Limestone with HCl' },
      shortTitle: { vi: 'Diện tích bề mặt CaCO₃ + HCl', en: 'Surface Area CaCO₃+HCl' },
      summary: { vi: 'Cho đá vôi dạng viên và dạng bột đập nhỏ vào 2 ống chứa cùng lượng HCl → đá vôi bột có diện tích tiếp xúc lớn nên thoát khí CO₂ nhanh hơn hẳn.', en: 'Compare CO₂ release rates between marble chips and crushed CaCO₃ powder in HCl.' },
      steps: {
        vi: [
          'Cho đá vôi viên (CaCO₃) vào ống (1) và đá vôi bột mịn (CaCO₃ bột) vào ống (2).',
          'Nhỏ lượng bằng nhau dung dịch HCl vào cả hai ống.',
          'So sánh tốc độ sủi bọt khí CO₂ và thời gian tan hết ở hai ống.'
        ],
        en: [
          'Place marble chips in tube 1 and powdered CaCO₃ in tube 2.',
          'Add equal volumes of HCl to both.',
          'Observe much faster effervescence in the powdered sample.'
        ]
      },
      equations: ['CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑'],
      phenomena: { vi: ['Ống đá vôi bột sủi bọt khí CO₂ dữ dội hơn và tan nhanh hơn nhiều so với đá vôi dạng viên.'], en: ['Powdered CaCO₃ fizzes markedly faster than marble chips.'] },
      conclusion: { vi: 'Tăng diện tích bề mặt tiếp xúc của chất rắn làm tăng tốc độ phản ứng dị thể.', en: 'Greater solid surface area speeds up heterogeneous reactions.' },
      safety: { vi: 'Lấy lượng CaCO₃ vừa phải tránh bọt trào.', en: 'Use moderate amounts of powder to avoid foam overflow.' },
      targetGoals: ['caco3_hcl'],
      reagents: ['CaCO3', 'CaCO3_pwd', 'HCl_05'],
      quickTools: ['stopwatch', 'test_tube', 'tube_rack', 'spatula', 'dropper'],
      preset: {
        racks: [{ x: 160, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: 'Viên 1g' }, { tubeLabel: 'Bột 1g' }] }],
        stopwatches: [{ x: 160, y: 155 }],
        bottles: [
          { chemId: 'CaCO3', x: 400, y: 465 },
          { chemId: 'CaCO3_pwd', x: 495, y: 465 },
          { chemId: 'HCl_05', x: 590, y: 465 }
        ],
        tools: [{ type: 'spatula', x: 360, y: 245 }, { type: 'dropper', x: 430, y: 245 }]
      }
    },

    {
      id: 'h10_b19_catalyst_h2o2',
      topic: 'kinetics',
      grade: 'hoa10',
      lesson: 'Bài 19 (tr. 99)',
      badge: { vi: 'Hóa 10 · Bài 19', en: 'Chem 10 · L19' },
      thumbType: 'o2_kmno4',
      title: { vi: 'Nghiên cứu ảnh hưởng của chất xúc tác (H₂O₂ 10% + MnO₂)', en: 'Catalyst Effect on Decomposition of 10% H₂O₂ (MnO₂)' },
      shortTitle: { vi: 'Xúc tác MnO₂ + H₂O₂ 10%', en: 'Catalyst MnO₂ + H₂O₂' },
      summary: { vi: 'Thêm một lượng nhỏ xúc tác MnO₂ vào dung dịch H₂O₂ 10% → khí O₂ thoát ra ồ ạt, chứng minh xúc tác làm giảm năng lượng hoạt hóa.', en: 'Add a small amount of MnO₂ to 10% H₂O₂ to trigger vigorous O₂ evolution by lowering activation energy.' },
      steps: {
        vi: [
          'Nhỏ dd H₂O₂ 10% vào 2 ống nghiệm (1) đối chứng và (2) thí nghiệm.',
          'Thêm một ít bột đen MnO₂ vào ống (2) → bọt khí O₂ không màu sủi dữ dội kèm tỏa nhiệt nhẹ (~42°C), còn MnO₂ không bị tiêu hao!',
          'Châm que đóm trên đèn cồn tạo tàn đỏ rồi đưa vào miệng ống (2) → tàn đóm đỏ bùng cháy sáng khẳng định khí O₂!'
        ],
        en: [
          'Add 10% H₂O₂ to control tube 1 and test tube 2.',
          'Add black MnO₂ powder to tube 2 → vigorous colorless O₂ bubbling with mild warming (~42°C) while MnO₂ stays unconsumed.',
          'Test the gas at tube 2 mouth with a glowing wooden splint → bursts into flame confirming O₂!'
        ]
      },
      equations: ['2H₂O₂ —MnO₂→ 2H₂O + O₂↑'],
      phenomena: { vi: ['Ống (2) sủi bọt khí O₂ không màu mạnh mẽ, hơi ấm lên, làm bùng cháy tàn đóm đỏ và giữ nguyên lượng xúc tác MnO₂.'], en: ['Tube 2 evolves intense colorless O₂ bubbles, warms slightly, reignites a glowing splint, and leaves MnO₂ unchanged.'] },
      conclusion: { vi: 'Chất xúc tác tạo ra con đường phản ứng có năng lượng hoạt hóa thấp hơn, giúp phản ứng xảy ra rất nhanh.', en: 'Catalysts provide an alternate pathway with lower activation energy.' },
      safety: { vi: 'Không đứng quá sát miệng ống khi H₂O₂ 10% phân hủy mạnh.', en: 'Keep clear of the tube mouth during rapid decomposition.' },
      targetGoals: ['h2o2_mno2', 'splint_reignite'],
      reagents: ['H2O2_10', 'MnO2'],
      quickTools: ['test_tube', 'tube_rack', 'glowing_splint', 'spirit_lamp', 'matchbox', 'dropper', 'spatula'],
      preset: {
        racks: [{ x: 115, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: 'ĐC' }, { tubeLabel: '+MnO₂' }] }],
        spiritLamps: [{ x: 265, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 355, y: 465 }],
        splints: [{ x: 300, y: 295 }],
        bottles: [{ chemId: 'H2O2_10', x: 480, y: 465 }, { chemId: 'MnO2', x: 575, y: 465 }],
        tools: [{ type: 'dropper', x: 430, y: 235 }, { type: 'spatula', x: 505, y: 235 }]
      }
    },

    {
      id: 'h10_b21_cl2_bleach',
      topic: 'gas',
      grade: 'hoa10',
      lesson: 'Bài 21 (tr. 109)',
      badge: { vi: 'Hóa 10 · Bài 21', en: 'Chem 10 · L21' },
      thumbType: 'cl2_combustion',
      title: { vi: 'Tìm hiểu tính tẩy màu của khí Chlorine ẩm (Giấy màu ẩm trong bình Cl₂)', en: 'Bleaching Power of Moist Chlorine Gas (Cl₂ + Damp Litmus Paper)' },
      shortTitle: { vi: 'Tính tẩy màu của khí Cl₂ ẩm', en: 'Bleaching by Moist Cl₂' },
      summary: { vi: 'Đưa mẩu giấy quỳ tím ẩm vào bình chứa khí Cl₂ vàng lục → giấy nhanh chóng mất màu hoàn toàn thành trắng do tác dụng oxi hóa mạnh của HClO.', en: 'Lower damp colored paper into yellow-green Cl₂ gas → bleaches pure white due to hypochlorous acid (HClO).' },
      steps: {
        vi: [
          'Kéo 2 mẩu giấy quỳ tím đặt lên mặt kính đồng hồ: giữ mẩu (1) KHÔ và nhỏ 1 giọt H₂O lên mẩu (2) để làm ẨM.',
          'Mở nắp kính bình khí Cl₂ vàng lục (có bông tẩm NaOH an toàn), đưa mẩu giấy KHÔ vào bình → giấy KHÔNG bị tẩy màu!',
          'Đưa tiếp mẩu giấy ẨM vào bình khí Cl₂ → giấy thoáng hóa đỏ (HCl) rồi nhanh chóng bị tẩy TRẮNG hoàn toàn (HClO)!'
        ],
        en: [
          'Pull 2 litmus strips onto the watch glass: keep strip 1 DRY and wet strip 2 with 1 drop of H₂O.',
          'Uncover the Cl₂ flask and test the DRY strip first → it does NOT bleach!',
          'Insert the MOIST strip into Cl₂ → it flashes red (HCl) and rapidly bleaches pure WHITE (HClO)!'
        ]
      },
      equations: ['Cl₂ khô + giấy màu khô → Không tẩy màu', 'Cl₂ + H₂O ⇌ HCl + HClO (tẩy trắng phẩm màu)'],
      phenomena: { vi: ['Mẩu giấy màu KHÔ giữ nguyên màu trong khí Cl₂; mẩu giấy ẨM thoáng hóa đỏ rồi bị tẩy trắng hoàn toàn!'], en: ['Dry paper retains its color in Cl₂; moist paper briefly reddens then bleaches completely white!'] },
      conclusion: { vi: 'Khí chlorine khô không tẩy màu; chỉ chlorine ẩm tạo hypochlorous acid (HClO) có tính oxi hóa mạnh mới tẩy màu được.', en: 'Only moist chlorine bleaches dyes by forming oxidizing HClO.' },
      safety: { vi: 'Khí Cl₂ rất độc — dùng panh kẹp giấy và đậy kín nắp kính có bông tẩm NaOH ngay sau khi thử.', en: 'Use forceps and recap the Cl₂ flask promptly.' },
      targetGoals: ['cl2_bleach'],
      reagents: ['LitmusBook', 'H2O'],
      quickTools: ['cl2_jar', 'watch_glass', 'forceps', 'dropper'],
      preset: {
        gasJars: [
          { x: 280, y: 465, gasType: 'Cl2', shape: 'erlenmeyer', hasWaterCushion: false },
          { x: 420, y: 465, gasType: 'Cl2', shape: 'erlenmeyer', hasWaterCushion: true }
        ],
        watchGlasses: [{ x: 130, y: 460 }],
        bottles: [{ chemId: 'LitmusBook', x: 130, y: 345 }, { chemId: 'H2O', x: 570, y: 465 }],
        tools: [{ type: 'dropper', x: 495, y: 245 }, { type: 'forceps', x: 560, y: 245 }]
      }
    },

    {
      id: 'h10_b21_halogen_disp',
      topic: 'gas',
      grade: 'hoa10',
      lesson: 'Bài 21 (tr. 110)',
      badge: { vi: 'Hóa 10 · Bài 21', en: 'Chem 10 · L21' },
      thumbType: 'halogen_displacement',
      title: { vi: 'Phản ứng thế của muối Halide (Cl₂ + NaBr/NaI và Br₂ + NaI)', en: 'Halogen Displacement Series (Cl₂ + NaBr/NaI & Br₂ + NaI)' },
      shortTitle: { vi: 'Thế Halogen: Cl₂ > Br₂ > I₂', en: 'Halogen Displacement' },
      summary: { vi: 'Chứng minh tính oxi hóa giảm dần Cl₂ > Br₂ > I₂ qua 3 ống nghiệm: Cl₂ đẩy Br₂ (vàng cam), Cl₂ & Br₂ đẩy I₂ (nâu sẫm).', en: 'Verify halogen oxidizing order Cl₂ > Br₂ > I₂ via color changes in NaBr and NaI solutions.' },
      steps: {
        vi: [
          'Cho NaBr vào ống (1); cho NaI vào ống (2) và ống (3).',
          'Nhỏ nước Cl₂ vào ống (1) → xuất hiện màu vàng cam của Br₂; nhỏ nước Cl₂ vào ống (2) → xuất hiện màu nâu sẫm của I₂.',
          'Nhỏ nước Br₂ vào ống (3) chứa NaI → chuyển màu nâu sẫm của I₂ (thêm hồ tinh bột hóa xanh tím).'
        ],
        en: [
          'Add NaBr to tube 1, and NaI to tubes 2 and 3.',
          'Add Cl₂ water to tubes 1 & 2 (orange Br₂ in tube 1, dark brown I₂ in tube 2).',
          'Add Br₂ water to tube 3 (dark brown I₂ displaced).'
        ]
      },
      equations: [
        'Cl₂ + 2NaBr → 2NaCl + Br₂ (vàng cam)',
        'Cl₂ + 2NaI → 2NaCl + I₂ (nâu sẫm)',
        'Br₂ + 2NaI → 2NaBr + I₂ (nâu sẫm)'
      ],
      phenomena: { vi: ['Ống (1) chuyển vàng cam; ống (2) và (3) chuyển màu vàng nâu/nâu sẫm đặc trưng của I₂.'], en: ['Tube 1 turns orange-yellow; tubes 2 and 3 turn deep amber-brown.'] },
      conclusion: { vi: 'Halogen mạnh hơn đẩy halogen yếu hơn ra khỏi dung dịch muối halide: Cl₂ > Br₂ > I₂.', en: 'More oxidizing halogens displace less oxidizing ones: Cl₂ > Br₂ > I₂.' },
      safety: { vi: 'Thao tác gọn gàng với nước Cl₂ và nước Br₂.', en: 'Handle halogen waters neatly and recap bottles.' },
      targetGoals: ['halogen_br2', 'halogen_i2'],
      reagents: ['NaCl', 'NaBr', 'NaI', 'Cl2_aq', 'Br2_aq', 'Starch'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [
          { x: 95, y: 465, slots: 2, tubes: [true, true] },
          { x: 240, y: 465, slots: 2, tubes: [true, true] }
        ],
        bottles: [
          { chemId: 'NaBr', x: 375, y: 465 },
          { chemId: 'NaI', x: 445, y: 465 },
          { chemId: 'Cl2_aq', x: 515, y: 465 },
          { chemId: 'Br2_aq', x: 585, y: 465 },
          { chemId: 'Starch', x: 445, y: 345 },
          { chemId: 'NaCl', x: 525, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 345, y: 245 }, { type: 'dropper', x: 410, y: 245 }]
      }
    },

    {
      id: 'h10_b22_hcl_zn_cu',
      topic: 'metal',
      grade: 'hoa10',
      lesson: 'Bài 22 (tr. 113)',
      badge: { vi: 'Hóa 10 · Bài 22', en: 'Chem 10 · L22' },
      thumbType: 'h2_metal_acid',
      title: { vi: 'Dung dịch HCl tác dụng với kim loại (Zn vs Cu)', en: 'Dilute HCl Reacting with Metals (Zn vs Cu)' },
      shortTitle: { vi: 'dd HCl + Zn & Cu', en: 'HCl + Zn vs Cu' },
      summary: { vi: 'Cho hạt kẽm (Zn) và lá đồng (Cu) vào hai ống nghiệm chứa HCl loãng để đối chiếu tính acid của HCl với kim loại trước và sau H.', en: 'Compare Zn (vigorous H₂ bubbling) against unreactive Cu in dilute HCl.' },
      steps: {
        vi: [
          'Nhỏ dung dịch HCl loãng vào cả 2 ống nghiệm (1) và (2).',
          'Cho hạt Zn vào ống (1) → sủi bọt khí H₂ mạnh và kẽm tan dần.',
          'Cho mảnh Cu vào ống (2) → không xảy ra phản ứng.'
        ],
        en: [
          'Add dilute HCl to tubes 1 and 2.',
          'Drop Zn granules into tube 1 → brisk colorless H₂ bubbles.',
          'Drop Cu into tube 2 → zero reaction.'
        ]
      },
      equations: ['Zn + 2HCl → ZnCl₂ + H₂↑', 'Cu + HCl → Không phản ứng'],
      phenomena: { vi: ['Ống Zn sủi bọt khí H₂ không màu đều đặn; ống Cu hoàn toàn không có hiện tượng.'], en: ['Zn dissolves with H₂ bubbles; Cu remains unchanged.'] },
      conclusion: { vi: 'Dung dịch HCl chỉ tác dụng với các kim loại đứng trước Hydrogen trong dãy hoạt động.', en: 'Dilute HCl reacts only with metals above hydrogen in the reactivity series.' },
      safety: { vi: 'Đậy nắp lọ HCl sau khi sử dụng.', en: 'Recap HCl after use.' },
      targetGoals: ['zn_acid'],
      reagents: ['HCl', 'Zn', 'Cu'],
      quickTools: ['test_tube', 'tube_rack', 'dropper', 'spatula', 'forceps'],
      preset: {
        racks: [{ x: 165, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [{ chemId: 'HCl', x: 405, y: 465 }, { chemId: 'Zn', x: 495, y: 465 }, { chemId: 'Cu', x: 585, y: 465 }],
        tools: [{ type: 'dropper', x: 340, y: 245 }, { type: 'spatula', x: 405, y: 245 }, { type: 'forceps', x: 470, y: 245 }]
      }
    },

    {
      id: 'h10_b22_hcl_nahco3',
      topic: 'acid_base',
      grade: 'hoa10',
      lesson: 'Bài 22 (tr. 114)',
      badge: { vi: 'Hóa 10 · Bài 22', en: 'Chem 10 · L22' },
      thumbType: 'co2_prep_limewater',
      title: { vi: 'Dung dịch HCl tác dụng với muối NaHCO₃ rắn (Baking soda)', en: 'Dilute HCl Reacting with Solid NaHCO₃ (Baking Soda)' },
      shortTitle: { vi: 'dd HCl + NaHCO₃ rắn', en: 'HCl + Solid NaHCO₃' },
      summary: { vi: 'Cho 1 thìa bột NaHCO₃ rắn vào ống nghiệm rồi nhỏ dd HCl loãng → bột trắng tan rất nhanh kèm sủi bọt khí CO₂ mãnh liệt.', en: 'Add dilute HCl onto solid NaHCO₃ powder for rapid dissolution and intense colorless CO₂ foaming.' },
      steps: {
        vi: [
          'Dùng thìa thủy tinh xúc bột NaHCO₃ rắn cho vào ống nghiệm.',
          'Dùng ống hút nhỏ dung dịch HCl loãng vào ống nghiệm.',
          'Quan sát bột NaHCO₃ tan nhanh và sủi bọt khí CO₂ dữ dội.'
        ],
        en: [
          'Scoop solid NaHCO₃ into a test tube.',
          'Add dilute HCl with the dropper.',
          'Watch rapid dissolution and intense colorless CO₂ bubbling.'
        ]
      },
      equations: ['NaHCO₃ + HCl → NaCl + H₂O + CO₂↑'],
      phenomena: { vi: ['Bột NaHCO₃ tan rất nhanh và giải phóng luồng bọt khí CO₂ không màu dày đặc.'], en: ['Solid NaHCO₃ dissolves instantly with vigorous colorless CO₂ effervescence.'] },
      conclusion: { vi: 'Hydrochloric acid phản ứng mạnh với muối hydrogencarbonate giải phóng khí CO₂.', en: 'HCl reacts rapidly with bicarbonate salts to liberate CO₂.' },
      safety: { vi: 'Nhỏ HCl từ từ để bọt CO₂ không tràn ra ngoài.', en: 'Dispense HCl gradually so foam does not overflow.' },
      targetGoals: ['nahco3_hcl'],
      reagents: ['NaHCO3', 'HCl'],
      quickTools: ['test_tube', 'tube_rack', 'spatula', 'dropper'],
      preset: {
        racks: [{ x: 170, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [{ chemId: 'NaHCO3', x: 425, y: 465 }, { chemId: 'HCl', x: 535, y: 465 }],
        tools: [{ type: 'spatula', x: 360, y: 245 }, { type: 'dropper', x: 430, y: 245 }]
      }
    },

    {
      id: 'h10_b22_halide_test',
      topic: 'acid_base',
      grade: 'hoa10',
      lesson: 'Bài 22 (tr. 115–116)',
      badge: { vi: 'Hóa 10 · Bài 22', en: 'Chem 10 · L22' },
      thumbType: 'halide_ppt',
      title: { vi: 'Nhận biết các ion Halide (F⁻, Cl⁻, Br⁻, I⁻) bằng dung dịch AgNO₃', en: 'Identify Halide Ions (F⁻, Cl⁻, Br⁻, I⁻) Using AgNO₃' },
      shortTitle: { vi: 'Nhận biết F⁻, Cl⁻, Br⁻, I⁻', en: 'Halide Ions + AgNO₃' },
      summary: { vi: 'Nhỏ AgNO₃ vào 4 ống chứa NaF, NaCl, NaBr, NaI → NaF không kết tủa, NaCl kết tủa trắng (AgCl), NaBr vàng nhạt (AgBr), NaI vàng đậm (AgI).', en: 'Add AgNO₃ to NaF, NaCl, NaBr, and NaI to observe no ppt, white AgCl, pale-yellow AgBr, and deep-yellow AgI.' },
      steps: {
        vi: [
          'Nhỏ lần lượt NaF vào ống (1), NaCl vào ống (2), NaBr vào ống (3) và NaI vào ống (4).',
          'Mở nút lọ AgNO₃ và nhỏ vào cả 4 ống nghiệm.',
          'So sánh màu sắc kết tủa đặc trưng tăng dần từ trắng (AgCl) → vàng nhạt (AgBr) → vàng đậm (AgI), còn NaF trong suốt!'
        ],
        en: [
          'Add NaF, NaCl, NaBr, and NaI into tubes 1–4.',
          'Dispense AgNO₃ solution into all four tubes.',
          'Compare results: clear (AgF), white (AgCl), pale yellow (AgBr), and deep yellow (AgI).'
        ]
      },
      equations: [
        'NaF + AgNO₃ → Không có kết tủa (AgF tan)',
        'NaCl + AgNO₃ → AgCl↓ (trắng) + NaNO₃',
        'NaBr + AgNO₃ → AgBr↓ (vàng nhạt) + NaNO₃',
        'NaI + AgNO₃ → AgI↓ (vàng đậm) + NaNO₃'
      ],
      phenomena: { vi: ['Ống 1 (NaF) không đổi; Ống 2 (NaCl) kết tủa trắng; Ống 3 (NaBr) kết tủa vàng nhạt; Ống 4 (NaI) kết tủa vàng đậm.'], en: ['Tube 1 stays clear; Tube 2 forms white AgCl; Tube 3 pale-yellow AgBr; Tube 4 deep-yellow AgI.'] },
      conclusion: { vi: 'Dung dịch AgNO₃ là thuốc thử chuẩn để phân biệt từng ion halide Cl⁻, Br⁻, I⁻ và F⁻.', en: 'Aqueous AgNO₃ distinguishes all four halide ions by precipitate color.' },
      safety: { vi: 'Đậy nắp lọ AgNO₃ (lọ nâu tránh sáng) sau khi thí nghiệm.', en: 'Recap amber AgNO₃ bottle after use.' },
      targetGoals: ['ppt_agcl', 'ppt_agbr', 'ppt_agi'],
      reagents: ['AgNO3', 'HNO3', 'NaF', 'NaCl', 'NaBr', 'NaI'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [
          { x: 95, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ darkBackdrop: true, tubeLabel: 'F⁻' }, { darkBackdrop: true, tubeLabel: 'Cl⁻' }] },
          { x: 245, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ darkBackdrop: true, tubeLabel: 'Br⁻' }, { darkBackdrop: true, tubeLabel: 'I⁻' }] }
        ],
        bottles: [
          { chemId: 'NaF', x: 380, y: 465 },
          { chemId: 'NaCl', x: 450, y: 465 },
          { chemId: 'NaBr', x: 520, y: 465 },
          { chemId: 'NaI', x: 590, y: 465 },
          { chemId: 'AgNO3', x: 660, y: 465 },
          { chemId: 'HNO3', x: 520, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 350, y: 245 }, { type: 'dropper', x: 420, y: 245 }]
      }
    }
  ];

  NS.EXP_HOA10 = EXP_HOA10;
})(window);
