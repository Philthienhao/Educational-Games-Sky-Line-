/* ==========================================================================
   ChemLab Studio 2.5D — Hóa học 12 (Kết nối tri thức với cuộc sống)
   Đầy đủ 29 thí nghiệm SGK (Bài 1, 2, 4, 5, 6, 8, 9, 10, 15, 16, 19, 22, 24, 25, 27, 29)
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});

  const EXP_HOA12 = [
    {
      id: 'h12_b1_ester_hydrolysis',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 1 (tr. 8)',
      badge: { vi: 'Hóa 12 · Bài 1', en: 'Chem 12 · L1' },
      thumbType: 'ester_2layer',
      title: { vi: 'Phản ứng thủy phân Ester (Ethyl acetate trong H₂SO₄ 20% vs NaOH 30%)', en: 'Hydrolysis of Ethyl Acetate (Acidic H₂SO₄ vs Alkaline NaOH)' },
      shortTitle: { vi: 'Thủy phân Ester (H⁺ vs OH⁻)', en: 'Ester Hydrolysis' },
      summary: { vi: 'Đun cách thủy Ethyl acetate trong H₂SO₄ (thuận nghịch, còn tách 2 lớp) và trong NaOH (một chiều, chuyển thành dung dịch đồng nhất).', en: 'Warm ethyl acetate in H₂SO₄ (reversible, stays 2-layer) vs NaOH (irreversible, becomes 1 homogeneous layer).' },
      steps: {
        vi: [
          'Nhỏ Ethyl acetate vào cả 2 ống (1) và (2); thêm H₂SO₄ vào ống (1) và NaOH vào ống (2) — cả hai tách 2 lớp rõ rệt.',
          'Đặt cả 2 ống vào Chậu nước nóng 72°C để đun cách thủy.',
          'Quan sát: ống (2) có NaOH phản ứng hoàn toàn nên lớp ester biến mất thành dung dịch đồng nhất; ống (1) thuận nghịch nên vẫn còn tách 2 lớp!'
        ],
        en: [
          'Add ethyl acetate to tubes 1 & 2; add H₂SO₄ to tube 1 and NaOH to tube 2 (both start 2-phase).',
          'Warm both in the 72°C hot-water bath.',
          'Tube 2 (NaOH) clarifies into a single phase (irreversible saponification), while tube 1 remains 2-layer.'
        ]
      },
      equations: [
        'CH₃COOC₂H₅ + H₂O ⇌(H⁺, t°) CH₃COOH + C₂H₅OH (thuận nghịch)',
        'CH₃COOC₂H₅ + NaOH —t°→ CH₃COONa + C₂H₅OH (một chiều, đồng nhất)'
      ],
      phenomena: { vi: ['Ống (1) (H₂SO₄): chất lỏng vẫn tách 2 lớp; Ống (2) (NaOH): chất lỏng trở nên đồng nhất hoàn toàn.'], en: ['Acidic tube stays 2-phase; alkaline NaOH tube becomes completely homogeneous.'] },
      conclusion: { vi: 'Thủy phân ester trong môi trường kiềm (xà phòng hóa) là phản ứng một chiều xảy ra hoàn toàn.', en: 'Alkaline ester hydrolysis proceeds irreversibly to completion.' },
      safety: { vi: 'Đun cách thủy 60–72°C an toàn, tránh lửa trần vì ester dễ cháy.', en: 'Heat gently in the water bath away from open flames.' },
      targetGoals: ['ester_hydro_base'],
      reagents: ['EthylAcetate', 'H2SO4_20', 'NaOH_30'],
      quickTools: ['water_bath', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 110, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: 'H⁺' }, { tubeLabel: 'OH⁻' }] }],
        waterBaths: [{ x: 300, y: 465, mode: 'hot', temp: 72 }],
        bottles: [{ chemId: 'EthylAcetate', x: 465, y: 465 }, { chemId: 'H2SO4_20', x: 545, y: 465 }, { chemId: 'NaOH_30', x: 625, y: 465 }],
        tools: [{ type: 'dropper', x: 405, y: 245 }, { type: 'dropper', x: 465, y: 245 }]
      }
    },

    {
      id: 'h12_b2_saponification',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 2 (tr. 16)',
      badge: { vi: 'Hóa 12 · Bài 2', en: 'Chem 12 · L2' },
      thumbType: 'ester_2layer',
      title: { vi: 'Phản ứng xà phòng hóa chất béo (Dầu thực vật + NaOH 40% + NaCl bão hòa)', en: 'Saponification of Vegetable Oil (Making Soap Layer)' },
      shortTitle: { vi: 'Xà phòng hóa chất béo', en: 'Saponification (Soap)' },
      summary: { vi: 'Đun sôi nhẹ Dầu thực vật + NaOH 40% trong Bát sứ đặt trên Kiềng sắt lưới tản nhiệt và Đèn cồn, khuấy đều bằng đũa thủy tinh (thêm H₂O giữ thể tích), sau đó rót NaCl bão hòa tách lớp xà phòng rắn màu trắng ngà!', en: 'Simmer vegetable oil + 40% NaOH in a Porcelain Dish on a Tripod wire gauze over a Spirit Lamp while stirring continuously (replenishing H₂O), then add saturated NaCl to salt out ivory-white soap curds!' },
      steps: {
        vi: [
          'Nhỏ Dầu thực vật và dung dịch NaOH 40% vào Bát sứ đặt trên Kiềng sắt lưới tản nhiệt.',
          'Châm lửa Đèn cồn đẩy vào dưới kiềng sắt, dùng Đũa thủy tinh khuấy đều liên tục (~10–12 giây; nhớ thêm nước cất H₂O khi nước bay hơi để giữ thể tích không đổi) đến khi hỗn hợp sánh đặc thành nhũ tương kem.',
          'Tắt đèn cồn rồi nhỏ dung dịch NaCl bão hòa vào bát sứ → lớp chất rắn xà phòng màu trắng ngà kết vón nổi rõ lên trên mặt!'
        ],
        en: [
          'Add vegetable oil and 40% NaOH into the porcelain dish on the tripod wire gauze.',
          'Light the spirit lamp underneath, stir continuously with the glass rod (~10–12 s; add distilled H₂O if water evaporates) until a thick creamy emulsion forms.',
          'Extinguish the lamp and add saturated NaCl → solid creamy-white soap curds separate atop the brine!'
        ]
      },
      equations: ['(RCOO)₃C₃H₅ + 3NaOH —t°→ 3RCOONa (xà phòng) + C₃H₅(OH)₃ (glycerol)'],
      phenomena: { vi: ['Hỗn hợp dầu + NaOH 40% đun khuấy sánh đặc lại; CHỈ sau khi thêm NaCl bão hòa mới tách thành lớp chất rắn xà phòng màu trắng ngà nổi trên mặt.'], en: ['Simmering oil + 40% NaOH thickens into emulsion; adding saturated NaCl salts out solid ivory soap curds on top.'] },
      conclusion: { vi: 'Đun chất béo với kiềm tạo muối sodium của acid béo (xà phòng) và glycerol; NaCl bão hòa làm giảm độ tan và tăng khối lượng riêng lớp dưới để tách xà phòng.', en: 'Alkaline triglyceride hydrolysis produces soap; saturated NaCl salting-out precipitates the solid soap layer.' },
      safety: { vi: 'NaOH 40% rất ăn mòn da; giữ thể tích nước đều khi đun để hỗn hợp không cháy khét đáy bát sứ.', en: '40% NaOH is highly caustic; replenish water during simmering.' },
      targetGoals: ['saponification'],
      reagents: ['VegetableOil', 'NaOH_40', 'H2O', 'NaCl_sat'],
      quickTools: ['tripod', 'porcelain_dish', 'spirit_lamp', 'matchbox', 'stir_rod', 'dropper'],
      preset: {
        tripods: [{ x: 170, y: 465 }],
        dishes: [{ x: 170, y: 369, hasHeatPad: false }],
        spiritLamps: [{ x: 295, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 375, y: 465 }],
        bottles: [
          { chemId: 'VegetableOil', x: 455, y: 465 },
          { chemId: 'NaOH_40', x: 520, y: 465 },
          { chemId: 'H2O', x: 585, y: 465 },
          { chemId: 'NaCl_sat', x: 650, y: 465 }
        ],
        tools: [{ type: 'stir_rod', x: 300, y: 245 }, { type: 'dropper', x: 375, y: 245 }]
      }
    },

    {
      id: 'h12_b4_glucose_cuoh2',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 4 (tr. 22)',
      badge: { vi: 'Hóa 12 · Bài 4', en: 'Chem 12 · L4' },
      thumbType: 'cu_complex',
      title: { vi: 'Tính chất polyalcohol của Glucose: Hòa tan Cu(OH)₂ tạo phức xanh lam thẫm', en: 'Polyalcohol Property of Glucose: Dissolving Cu(OH)₂ to Deep Blue Complex' },
      shortTitle: { vi: 'Glucose + Cu(OH)₂ (Xanh lam)', en: 'Glucose + Cu(OH)₂' },
      summary: { vi: 'Cho dung dịch Glucose vào ống nghiệm chứa kết tủa Cu(OH)₂ mới điều chế ở nhiệt độ thường → kết tủa tan tạo dung dịch phức màu xanh lam thẫm.', en: 'Add glucose to freshly precipitated Cu(OH)₂ at room temperature → dissolves into a deep royal-blue complex.' },
      steps: {
        vi: [
          'Nhỏ dd NaOH và dd CuSO₄ vào ống nghiệm để tạo kết tủa xanh lam Cu(OH)₂.',
          'Nhỏ dung dịch Glucose vào ống nghiệm ở nhiệt độ thường.',
          'Quan sát kết tủa tan hoàn toàn chuyển thành dung dịch phức màu xanh lam thẫm trong suốt!'
        ],
        en: [
          'Precipitate sky-blue Cu(OH)₂ from NaOH + CuSO₄.',
          'Add glucose solution at room temperature.',
          'Watch the precipitate dissolve into a deep sapphire-blue copper(II) complex.'
        ]
      },
      equations: ['2C₆H₁₂O₆ + Cu(OH)₂ → (C₆H₁₁O₆)₂Cu (dd xanh lam thẫm) + 2H₂O'],
      phenomena: { vi: ['Kết tủa xanh lam Cu(OH)₂ tan hết tạo thành dung dịch phức màu xanh lam thẫm đồng nhất.'], en: ['Cu(OH)₂ dissolves completely yielding a clear deep royal-blue solution.'] },
      conclusion: { vi: 'Phân tử glucose có nhiều nhóm –OH liền kề nên hòa tan được Cu(OH)₂ ở nhiệt độ thường.', en: 'Adjacent –OH groups in glucose chelate Cu²⁺ at room temperature.' },
      safety: { vi: 'Dùng lượng nhỏ CuSO₄ và dư NaOH để kết tủa Cu(OH)₂ rõ nét.', en: 'Use slight excess NaOH when preparing Cu(OH)₂.' },
      targetGoals: ['ppt_cuoh2', 'polyol_cu_complex'],
      reagents: ['CuSO4', 'NaOH', 'Glucose'],
      quickTools: ['test_tube', 'tube_rack', 'dropper', 'stir_rod'],
      preset: {
        racks: [{ x: 165, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [{ chemId: 'CuSO4', x: 405, y: 465 }, { chemId: 'NaOH', x: 495, y: 465 }, { chemId: 'Glucose', x: 585, y: 465 }],
        tools: [{ type: 'dropper', x: 340, y: 245 }, { type: 'dropper', x: 405, y: 245 }, { type: 'stir_rod', x: 470, y: 245 }]
      }
    },

    {
      id: 'h12_b4_glucose_aldehyde',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 4 (tr. 22)',
      badge: { vi: 'Hóa 12 · Bài 4', en: 'Chem 12 · L4' },
      thumbType: 'brick_red_cu2o',
      title: { vi: 'Tính chất Aldehyde của Glucose (Cu(OH)₂ đun nóng, Tollens, Nước Br₂)', en: 'Aldehyde Properties of Glucose (Cu₂O↓, Silver Mirror & Br₂ Water)' },
      shortTitle: { vi: 'Tính aldehyde của Glucose (3 TN)', en: 'Glucose Aldehyde (3 Tests)' },
      summary: { vi: 'Thực hiện trọn bộ 3 phản ứng nhóm –CHO của Glucose: tạo kết tủa đỏ gạch Cu₂O khi đun với Cu(OH)₂, tráng gương bạc với Tollens và làm mất màu nước Br₂.', en: 'Run all 3 aldehyde tests on glucose: brick-red Cu₂O on heating, Tollens silver mirror, and bromine water decolorization.' },
      steps: {
        vi: [
          'TN1 (Cu(OH)₂, t°): Tạo Cu(OH)₂ + Glucose rồi đặt vào chậu nước nóng 72°C → kết tủa đỏ gạch Cu₂O!',
          'TN2 (Tollens): Trộn AgNO₃ + NH₃ + Glucose rồi ngâm nước nóng → lớp gương bạc sáng bóng!',
          'TN3 (Nước Br₂): Nhỏ nước Br₂ vàng cam + Glucose → nước Br₂ mất màu hoàn toàn ở nhiệt độ thường!'
        ],
        en: [
          'Test 1: Cu(OH)₂ + glucose heated in 72°C bath → brick-red Cu₂O↓.',
          'Test 2: AgNO₃ + NH₃ + glucose heated → gleaming silver mirror.',
          'Test 3: Orange Br₂ water + glucose → decolorizes at room temperature.'
        ]
      },
      equations: [
        'C₅H₁₁O₅CHO + 2Cu(OH)₂ + NaOH —t°→ C₅H₁₁O₅COONa + Cu₂O↓ (đỏ gạch) + 3H₂O',
        'C₅H₁₁O₅CHO + 2[Ag(NH₃)₂]OH —t°→ C₅H₁₁O₅COONH₄ + 2Ag↓ + 3NH₃ + H₂O',
        'C₅H₁₁O₅CHO + Br₂ + H₂O → C₅H₁₁O₅COOH + 2HBr (mất màu Br₂)'
      ],
      phenomena: { vi: ['TN1: kết tủa đỏ gạch Cu₂O; TN2: gương bạc sáng bám thành ống; TN3: nước bromine mất màu hoàn toàn.'], en: ['Brick-red Cu₂O precipitate, silver mirror coating, and complete Br₂ decolorization.'] },
      conclusion: { vi: 'Glucose thể hiện đầy đủ tính chất của nhóm chức aldehyde (–CHO); phản ứng với Br₂ giúp phân biệt glucose với fructose.', en: 'Glucose reduces Cu(OH)₂, Tollens reagent, and bromine water via its aldehyde group.' },
      safety: { vi: 'Nước bromine có mùi hắc và ăn mòn nhẹ, đậy nắp sau khi lấy.', en: 'Recap bromine water immediately after use.' },
      targetGoals: ['cu2o_brick_red', 'silver_mirror', 'glucose_br2'],
      reagents: ['Glucose', 'Fructose', 'CuSO4', 'NaOH', 'AgNO3', 'NH3', 'Br2_aq'],
      quickTools: ['water_bath', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [
          { x: 88, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: 'Cu₂O' }, { tubeLabel: 'Tollens' }] },
          { x: 220, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: 'Glu+Br₂' }, { tubeLabel: 'Fru+Br₂' }] }
        ],
        waterBaths: [{ x: 375, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'Glucose', x: 505, y: 465 },
          { chemId: 'CuSO4', x: 565, y: 465 },
          { chemId: 'NaOH', x: 625, y: 465 },
          { chemId: 'Br2_aq', x: 475, y: 345 },
          { chemId: 'AgNO3', x: 535, y: 345 },
          { chemId: 'NH3', x: 595, y: 345 },
          { chemId: 'Fructose', x: 655, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 345, y: 235 }, { type: 'dropper', x: 405, y: 235 }]
      }
    },

    {
      id: 'h12_b5_saccharose_cuoh2',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 5 (tr. 26)',
      badge: { vi: 'Hóa 12 · Bài 5', en: 'Chem 12 · L5' },
      thumbType: 'cu_complex',
      title: { vi: 'Phản ứng của Saccharose với Cu(OH)₂ (Tạo phức xanh lam, không khử Cu₂O)', en: 'Reaction of Sucrose (Saccharose) with Cu(OH)₂' },
      shortTitle: { vi: 'Saccharose + Cu(OH)₂', en: 'Sucrose + Cu(OH)₂' },
      summary: { vi: 'Saccharose hòa tan kết tủa xanh lam Cu(OH)₂ thành dung dịch phức xanh lam thẫm nhưng không tạo kết tủa đỏ gạch Cu₂O khi đun nóng.', en: 'Sucrose dissolves Cu(OH)₂ into a deep royal-blue complex at room temperature without reducing it to Cu₂O.' },
      steps: {
        vi: [
          'Trộn dd NaOH và dd CuSO₄ trong ống nghiệm để tạo kết tủa xanh lam Cu(OH)₂.',
          'Nhỏ dung dịch Saccharose 5% vào ống nghiệm.',
          'Quan sát kết tủa tan tạo dung dịch phức màu xanh lam thẫm đặc trưng của polyalcohol.'
        ],
        en: [
          'Generate sky-blue Cu(OH)₂ from NaOH + CuSO₄.',
          'Add 5% sucrose solution.',
          'Watch the precipitate dissolve cleanly into a deep royal-blue complex.'
        ]
      },
      equations: ['2C₁₂H₂₂O₁₁ + Cu(OH)₂ → (C₁₂H₂₁O₁₁)₂Cu (dd xanh lam thẫm) + 2H₂O'],
      phenomena: { vi: ['Kết tủa Cu(OH)₂ tan tạo dung dịch màu xanh lam thẫm đồng nhất.'], en: ['Sky-blue Cu(OH)₂ dissolves into a deep sapphire-blue solution.'] },
      conclusion: { vi: 'Saccharose có nhiều nhóm –OH liền kề nên hòa tan Cu(OH)₂, nhưng không có nhóm –CHO tự do nên không có tính khử.', en: 'Sucrose is a non-reducing disaccharide that chelates Cu(OH)₂ via adjacent –OH groups.' },
      safety: { vi: 'Đậy nắp lọ sau khi thao tác.', en: 'Recap bottles after use.' },
      targetGoals: ['ppt_cuoh2', 'polyol_cu_complex'],
      reagents: ['CuSO4', 'NaOH', 'Saccharose'],
      quickTools: ['water_bath', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 110, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 295, y: 465, mode: 'hot', temp: 72 }],
        bottles: [{ chemId: 'CuSO4', x: 465, y: 465 }, { chemId: 'NaOH', x: 545, y: 465 }, { chemId: 'Saccharose', x: 625, y: 465 }],
        tools: [{ type: 'dropper', x: 390, y: 245 }, { type: 'dropper', x: 455, y: 245 }]
      }
    },

    {
      id: 'h12_b6_starch_hydro_cu2o',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 6 (tr. 29)',
      badge: { vi: 'Hóa 12 · Bài 6', en: 'Chem 12 · L6' },
      thumbType: 'brick_red_cu2o',
      title: { vi: 'Thủy phân tinh bột trong HCl & nhận biết sản phẩm Glucose bằng Cu(OH)₂ nóng', en: 'Starch Hydrolysis Confirmed by Brick-Red Cu₂O Precipitation' },
      shortTitle: { vi: 'Thủy phân tinh bột → Cu₂O↓', en: 'Starch Hydrolysis → Cu₂O' },
      summary: { vi: 'Đun nóng hồ tinh bột với HCl, trung hòa acid bằng NaHCO₃ rồi thử với Cu(OH)₂ đun nóng → tạo kết tủa đỏ gạch Cu₂O chứng minh tạo ra Glucose.', en: 'Hydrolyze starch in warm HCl, neutralize with NaHCO₃, and heat with Cu(OH)₂ to form brick-red Cu₂O.' },
      steps: {
        vi: [
          'Nhỏ Hồ tinh bột và dd HCl vào ống (1), đặt vào Chậu nước nóng 72°C để thủy phân tạo Glucose.',
          'Trung hòa acid dư bằng bột NaHCO₃ (hoặc thêm dư NaOH) và nhỏ CuSO₄ để tạo Cu(OH)₂.',
          'Tiếp tục ngâm trong Chậu nước nóng → xuất hiện kết tủa đỏ gạch Cu₂O khẳng định sản phẩm là Glucose!'
        ],
        en: [
          'Heat starch + HCl in the 72°C water bath to produce glucose.',
          'Neutralize with NaHCO₃, add NaOH + CuSO₄ to form Cu(OH)₂.',
          'Keep heating in the water bath → brick-red Cu₂O confirms glucose!'
        ]
      },
      equations: ['(C₆H₁₀O₅)ₙ + nH₂O —H⁺, t°→ nC₆H₁₂O₆', 'C₆H₁₂O₆ + 2Cu(OH)₂ + NaOH —t°→ C₆H₁₁O₇Na + Cu₂O↓ + 3H₂O'],
      phenomena: { vi: ['Sau khi thủy phân, trung hòa và đun với Cu(OH)₂ xuất hiện kết tủa đỏ gạch Cu₂O.'], en: ['After hydrolysis and alkaline Cu(OH)₂ heating, brick-red Cu₂O precipitates.'] },
      conclusion: { vi: 'Sản phẩm cuối cùng của phản ứng thủy phân hoàn toàn tinh bột là glucose.', en: 'Complete acid hydrolysis of starch yields reducing sugar glucose.' },
      safety: { vi: 'Phải trung hòa hết acid bằng NaHCO₃ trước khi tạo Cu(OH)₂.', en: 'Neutralize acid with NaHCO₃ before testing with Cu(OH)₂.' },
      targetGoals: ['starch_hydrolyzed', 'cu2o_brick_red'],
      reagents: ['Starch', 'HCl', 'NaHCO3', 'NaOH', 'CuSO4', 'LitmusBook'],
      quickTools: ['water_bath', 'test_tube', 'tube_rack', 'dropper', 'spatula'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 270, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'Starch', x: 430, y: 465 },
          { chemId: 'HCl', x: 500, y: 465 },
          { chemId: 'NaHCO3', x: 570, y: 465 },
          { chemId: 'NaOH', x: 640, y: 465 },
          { chemId: 'CuSO4', x: 495, y: 345 },
          { chemId: 'LitmusBook', x: 580, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 355, y: 245 }, { type: 'spatula', x: 420, y: 245 }]
      }
    },

    {
      id: 'h12_b6_starch_i2',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 6 (tr. 29)',
      badge: { vi: 'Hóa 12 · Bài 6', en: 'Chem 12 · L6' },
      thumbType: 'starch_iodine',
      title: { vi: 'Phản ứng màu đặc trưng của Hồ tinh bột 1% với Iodine (I₂/KI)', en: 'Starch–Iodine Complex Color Test (1% Starch + I₂/KI)' },
      shortTitle: { vi: 'Hồ tinh bột 1% + Iodine', en: 'Starch + I₂ Color Test' },
      summary: { vi: 'Nhỏ vài giọt dung dịch I₂ trong KI vào hồ tinh bột 1% → xuất hiện phức màu xanh tím đậm (mất màu khi đun nóng, hồi màu khi làm lạnh).', en: 'Iodine intercalates into helical amylose producing a deep blue-violet color that fades when heated and returns on cooling.' },
      steps: {
        vi: [
          'Nhỏ Hồ tinh bột 1% vào ống nghiệm rồi nhỏ vài giọt dd I₂/KI → chuyển ngay màu xanh tím đậm.',
          'Thử ngâm ống nghiệm vào Chậu nước nóng 72°C (màu xanh tím nhạt đi) rồi chuyển sang Chậu nước đá (màu đậm trở lại)!'
        ],
        en: [
          'Mix 1% starch with I₂/KI → instant deep blue-violet.',
          'Warm in the 72°C water bath to see the color fade as helices unwind, then cool to restore it!'
        ]
      },
      equations: ['Amylose (mạch xoắn lò xo) + I₂ ⇌ Phức xanh tím đậm'],
      phenomena: { vi: ['Dung dịch chuyển sang màu xanh tím đậm đặc trưng; đun nóng màu nhạt dần và hồi lại khi làm nguội.'], en: ['Intense blue-violet appears immediately, fading reversibly upon heating.'] },
      conclusion: { vi: 'Cấu trúc xoắn của amylose trong tinh bột hấp phụ phân tử I₂ tạo màu xanh tím đặc trưng.', en: 'Helical amylose chains trap I₂ molecules forming the classic blue-violet complex.' },
      safety: { vi: 'Tránh làm rớt dung dịch I₂ ra quần áo.', en: 'Avoid staining with iodine.' },
      targetGoals: ['starch_i2'],
      reagents: ['Starch', 'I2_aq'],
      quickTools: ['test_tube', 'tube_rack', 'water_bath', 'ice_bath', 'dropper'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 270, y: 465, mode: 'hot', temp: 72 }, { x: 475, y: 465, mode: 'ice', temp: 0 }],
        bottles: [{ chemId: 'Starch', x: 615, y: 465 }, { chemId: 'I2_aq', x: 615, y: 345 }],
        tools: [{ type: 'dropper', x: 375, y: 245 }]
      }
    },

    {
      id: 'h12_b6_cellulose_hydro',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 6 (tr. 30)',
      badge: { vi: 'Hóa 12 · Bài 6', en: 'Chem 12 · L6' },
      thumbType: 'brick_red_cu2o',
      title: { vi: 'Thủy phân Cellulose (Bông) trong H₂SO₄ 70% & thử Cu(OH)₂ nóng', en: 'Acid Hydrolysis of Cellulose (Cotton in 70% H₂SO₄ → Glucose)' },
      shortTitle: { vi: 'Thủy phân Cellulose (Bông)', en: 'Cellulose Hydrolysis' },
      summary: { vi: 'Hòa tan bông (cellulose) trong H₂SO₄ 70% nóng, trung hòa bằng NaHCO₃/NaOH rồi đun với Cu(OH)₂ → xuất hiện kết tủa đỏ gạch Cu₂O.', en: 'Hydrolyze cotton cellulose in warm 70% H₂SO₄, neutralize, and confirm glucose via brick-red Cu₂O.' },
      steps: {
        vi: [
          'Cho Bông (Cellulose) và H₂SO₄ đặc (70%) vào ống nghiệm rồi ngâm Chậu nước nóng 72°C để bông tan và thủy phân thành glucose.',
          'Trung hòa bằng NaHCO₃ + thêm NaOH dư và CuSO₄ rồi tiếp tục ngâm nóng → xuất hiện kết tủa đỏ gạch Cu₂O!'
        ],
        en: [
          'Add cotton cellulose and conc. H₂SO₄ to a tube and warm at 72°C until hydrolyzed.',
          'Neutralize with NaHCO₃, add NaOH + CuSO₄, and warm to produce brick-red Cu₂O!'
        ]
      },
      equations: ['(C₆H₁₀O₅)ₙ + nH₂O —H₂SO₄ 70%, t°→ nC₆H₁₂O₆ (Glucose)'],
      phenomena: { vi: ['Sợi bông tan dần tạo dung dịch đồng nhất; sau khi trung hòa và đun với Cu(OH)₂ tạo kết tủa đỏ gạch Cu₂O.'], en: ['Cotton dissolves on warming; neutralized hydrolysate reduces Cu(OH)₂ to brick-red Cu₂O.'] },
      conclusion: { vi: 'Cellulose bị thủy phân hoàn toàn trong môi trường acid mạnh đun nóng thu được glucose.', en: 'Cellulose hydrolyzes completely under strong hot acid to yield glucose.' },
      safety: { vi: 'Cẩn thận khi thao tác với H₂SO₄ 70%.', en: 'Handle 70% H₂SO₄ with care.' },
      targetGoals: ['cellulose_hydrolyzed', 'cu2o_brick_red'],
      reagents: ['Cotton', 'H2SO4_70', 'NaHCO3', 'NaOH', 'CuSO4', 'LitmusBook'],
      quickTools: ['water_bath', 'test_tube', 'tube_rack', 'spatula', 'dropper', 'stir_rod'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 270, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'Cotton', x: 430, y: 465 },
          { chemId: 'H2SO4_70', x: 500, y: 465 },
          { chemId: 'NaHCO3', x: 570, y: 465 },
          { chemId: 'NaOH', x: 640, y: 465 },
          { chemId: 'CuSO4', x: 495, y: 345 },
          { chemId: 'LitmusBook', x: 580, y: 345 }
        ],
        tools: [{ type: 'spatula', x: 335, y: 245 }, { type: 'dropper', x: 400, y: 245 }, { type: 'stir_rod', x: 465, y: 245 }]
      }
    },

    {
      id: 'h12_b6_nitrocellulose',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 6 (tr. 30)',
      badge: { vi: 'Hóa 12 · Bài 6', en: 'Chem 12 · L6' },
      thumbType: 'dish_burn',
      title: { vi: 'Phản ứng của Cellulose với HNO₃ đặc (Điều chế & đốt Cellulose trinitrate)', en: 'Nitration of Cellulose (Preparing & Igniting Guncotton)' },
      shortTitle: { vi: 'Cellulose + HNO₃ đặc', en: 'Nitrocellulose Synthesis' },
      summary: { vi: 'Nitro hóa bông bằng hỗn hợp HNO₃ đặc / H₂SO₄ đặc ở 72°C thu cellulose trinitrate (bông thuốc súng) màu vàng nhạt cháy bùng rất nhanh không khói.', en: 'Nitrate cotton with mixed conc. HNO₃ / H₂SO₄ to form nitrocellulose (guncotton) that flashes rapidly.' },
      steps: {
        vi: [
          'Cho Bông (Cellulose), HNO₃ đặc và H₂SO₄ đặc vào ống nghiệm rồi ngâm Chậu nước nóng 65–72°C tạo bông thuốc súng (cellulose trinitrate) màu vàng ngà.',
          'Dùng Panh gắp bông thuốc súng tráng rửa trong cốc Nước cất, thấm khô trên Giấy thấm rồi đặt lên Bát sứ.',
          'Châm Que đóm cháy trên đèn cồn và chạm nhẹ vào bông thuốc súng trên bát sứ → cháy bùng cực nhanh không khói, không tro!'
        ],
        en: [
          'Nitrate cotton with conc. HNO₃ + H₂SO₄ in the 65–72°C water bath to obtain pale-ivory nitrocellulose.',
          'Use forceps to rinse the nitrocellulose in the water beaker, blot dry on filter paper, and place it in the porcelain dish.',
          'Touch with a burning wooden splint → instant bright flash burn with virtually no smoke or ash!'
        ]
      },
      equations: ['[C₆H₇O₂(OH)₃]ₙ + 3nHNO₃ (đặc) —H₂SO₄ đặc, t°→ [C₆H₇O₂(ONO₂)₃]ₙ + 3nH₂O'],
      phenomena: { vi: ['Bông chuyển màu vàng ngà; sau khi rửa sạch, thấm khô và đốt trên bát sứ thì cháy bùng chớp nhoáng (~0,5s), không khói, không tro!'], en: ['Cotton turns pale ivory; once rinsed, dried, and ignited on the dish, it flashes cleanly (~0.5 s) with zero smoke or ash!'] },
      conclusion: { vi: 'Mỗi mắt xích glucose trong cellulose còn 3 nhóm –OH tự do nên tạo được ester cellulose trinitrate.', en: 'Three free –OH groups per glucose unit allow trinitration to cellulose trinitrate.' },
      safety: { vi: 'Cellulose trinitrate cháy nổ rất nhanh — chỉ thực hiện với lượng bông cực nhỏ và rửa sạch acid.', en: 'Nitrocellulose is highly flammable; use tiny amounts and rinse thoroughly.' },
      targetGoals: ['nitrocellulose'],
      reagents: ['Cotton', 'HNO3_conc', 'H2SO4_conc'],
      quickTools: ['water_bath', 'beaker', 'filter_paper', 'porcelain_dish', 'forceps', 'glowing_splint', 'spirit_lamp', 'matchbox', 'dropper'],
      preset: {
        racks: [{ x: 85, y: 465, slots: 2, tubes: [true, false] }],
        waterBaths: [{ x: 225, y: 465, mode: 'hot', temp: 68 }],
        beakers: [{ x: 350, y: 465, maxMl: 100, label: 'Rửa H₂O', liquidVol: 65, reagents: { H2O: 12 }, liquidRGBA: [212, 238, 255, 0.28] }],
        dishes: [{ x: 440, y: 465, hasHeatPad: true }],
        accessories: [{ type: 'filter_paper', x: 350, y: 345 }],
        spiritLamps: [{ x: 525, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 605, y: 465 }],
        splints: [{ x: 465, y: 300 }],
        bottles: [{ chemId: 'Cotton', x: 485, y: 345 }, { chemId: 'HNO3_conc', x: 555, y: 345 }, { chemId: 'H2SO4_conc', x: 625, y: 345 }],
        tools: [{ type: 'forceps', x: 295, y: 240 }, { type: 'dropper', x: 365, y: 240 }]
      }
    },

    {
      id: 'h12_b6_schweizer',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 6 (tr. 31)',
      badge: { vi: 'Hóa 12 · Bài 6', en: 'Chem 12 · L6' },
      thumbType: 'cu_complex',
      title: { vi: 'Tính tan của Cellulose (Bông) trong nước Schweizer [Cu(NH₃)₄](OH)₂', en: 'Dissolution of Cellulose in Deep-Blue Schweizer Reagent' },
      shortTitle: { vi: 'Cellulose tan trong Schweizer', en: 'Cellulose + Schweizer' },
      summary: { vi: 'Cho bông (cellulose) vào nước Schweizer màu xanh lam thẫm → sợi bông tan hoàn toàn tạo dung dịch xanh sánh đặc đồng nhất.', en: 'Cotton fibers dissolve completely in deep royal-blue Schweizer reagent [Cu(NH₃)₄](OH)₂.' },
      steps: {
        vi: [
          'Nhỏ Nước Schweizer màu xanh lam thẫm vào ống nghiệm (hoặc tự pha từ CuSO₄ + NaOH + NH₃ dư).',
          'Dùng thìa thủy tinh cho Bông (Cellulose) vào ống nghiệm.',
          'Quan sát các sợi bông tan dần hoàn toàn trong nước Schweizer tạo dung dịch xanh thẫm đồng nhất!'
        ],
        en: [
          'Dispense deep-blue Schweizer reagent into a test tube.',
          'Add cotton cellulose fibers.',
          'Watch the cotton completely dissolve into a viscous royal-blue solution!'
        ]
      },
      equations: ['Cellulose + [Cu(NH₃)₄](OH)₂ (nước Schweizer) → Dung dịch phức tan màu xanh lam thẫm'],
      phenomena: { vi: ['Cellulose không tan trong nước thường nhưng tan hoàn toàn trong nước Schweizer tạo dung dịch xanh lam thẫm.'], en: ['Insoluble cotton dissolves completely in Schweizer reagent yielding a deep blue solution.'] },
      conclusion: { vi: 'Tính tan trong nước Schweizer được ứng dụng trong công nghiệp sản xuất tơ đồng–ammonia.', en: 'Dissolving cellulose in Schweizer reagent is used to spin cuprammonium rayon.' },
      safety: { vi: 'Nước Schweizer có mùi NH₃ mạnh, đậy nắp sau khi dùng.', en: 'Schweizer reagent has strong ammonia vapor; recap promptly.' },
      targetGoals: ['cellulose_schweizer'],
      reagents: ['Schweizer', 'Cotton', 'CuSO4', 'NaOH', 'NH3'],
      quickTools: ['test_tube', 'tube_rack', 'spatula', 'dropper', 'stir_rod'],
      preset: {
        racks: [{ x: 130, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [
          { chemId: 'Schweizer', x: 365, y: 465 },
          { chemId: 'Cotton', x: 440, y: 465 },
          { chemId: 'CuSO4', x: 515, y: 465 },
          { chemId: 'NaOH', x: 585, y: 465 },
          { chemId: 'NH3', x: 515, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 335, y: 245 }, { type: 'spatula', x: 400, y: 245 }, { type: 'stir_rod', x: 465, y: 245 }]
      }
    },

    {
      id: 'h12_b8_methylamine',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 8 (tr. 38)',
      badge: { vi: 'Hóa 12 · Bài 8', en: 'Chem 12 · L8' },
      thumbType: 'cu_complex',
      title: { vi: 'Phản ứng của nhóm Amine (Methylamine với Quỳ/PP, HCl, FeCl₃ và CuSO₄)', en: 'Reactions of Methylamine (Indicators, HCl, Fe(OH)₃↓ & Blue Cu Complex)' },
      shortTitle: { vi: 'Tính chất của Methylamine', en: 'Methylamine Reactions' },
      summary: { vi: 'Thực hiện trọn bộ 4 thí nghiệm của CH₃NH₂: hóa xanh quỳ tím & hồng PP, trung hòa HCl, tạo kết tủa nâu đỏ Fe(OH)₃ với FeCl₃ và tạo phức xanh thẫm với CuSO₄.', en: 'Test methylamine with litmus/PP, HCl neutralization, rust-brown Fe(OH)₃ with FeCl₃, and deep-blue complex with CuSO₄.' },
      steps: {
        vi: [
          'Nhỏ Methylamine lên quỳ tím (hóa xanh) hoặc vào ống có Phenolphthalein (hóa hồng) rồi trung hòa bằng HCl.',
          'Ống (1): Trộn FeCl₃ + Methylamine → xuất hiện kết tủa nâu đỏ Fe(OH)₃!',
          'Ống (2): Trộn CuSO₄ + Methylamine dư → ban đầu tạo kết tủa xanh lam Cu(OH)₂ rồi tan thành phức xanh lam thẫm!'
        ],
        en: [
          'Verify alkalinity of methylamine with litmus/PP and neutralize with HCl.',
          'Tube 1: FeCl₃ + methylamine → rust-brown Fe(OH)₃ precipitate.',
          'Tube 2: CuSO₄ + excess methylamine → blue Cu(OH)₂ dissolves into a deep royal-blue complex!'
        ]
      },
      equations: [
        'CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻ (hóa xanh quỳ, hồng PP)',
        'FeCl₃ + 3CH₃NH₂ + 3H₂O → Fe(OH)₃↓ (nâu đỏ) + 3CH₃NH₃Cl',
        'Cu(OH)₂ + 4CH₃NH₂ → [Cu(CH₃NH₂)₄](OH)₂ (phức xanh lam thẫm)'
      ],
      phenomena: { vi: ['Methylamine hóa xanh quỳ, tạo kết tủa nâu đỏ Fe(OH)₃ với FeCl₃ và hòa tan Cu(OH)₂ thành phức màu xanh lam thẫm.'], en: ['Methylamine turns litmus blue, precipitates rust-brown Fe(OH)₃, and forms a deep blue copper complex.'] },
      conclusion: { vi: 'Alkylamine (như methylamine) có tính base mạnh hơn NH₃ và có khả năng tạo phức với ion Cu²⁺.', en: 'Methylamine exhibits strong base character and forms complexes with Cu²⁺.' },
      safety: { vi: 'Methylamine có mùi khai đặc trưng, đậy nút kín sau khi lấy.', en: 'Recap methylamine promptly.' },
      targetGoals: ['ppt_feoh3', 'cu_amine_complex'],
      reagents: ['Methylamine', 'FeCl3', 'CuSO4', 'HCl', 'Phenolphthalein', 'LitmusBook'],
      quickTools: ['test_tube', 'tube_rack', 'watch_glass', 'dropper'],
      preset: {
        racks: [
          { x: 90, y: 465, slots: 2, tubes: [true, true] },
          { x: 225, y: 465, slots: 2, tubes: [true, false] }
        ],
        watchGlasses: [{ x: 165, y: 345 }],
        bottles: [
          { chemId: 'LitmusBook', x: 75, y: 345 },
          { chemId: 'Methylamine', x: 375, y: 465 },
          { chemId: 'FeCl3', x: 450, y: 465 },
          { chemId: 'CuSO4', x: 525, y: 465 },
          { chemId: 'HCl', x: 600, y: 465 },
          { chemId: 'Phenolphthalein', x: 490, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 340, y: 245 }, { type: 'dropper', x: 410, y: 245 }]
      }
    },

    {
      id: 'h12_b8_aniline_br2',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 8 (tr. 39)',
      badge: { vi: 'Hóa 12 · Bài 8', en: 'Chem 12 · L8' },
      thumbType: 'organic_bromine',
      title: { vi: 'Phản ứng của Aniline với nước Bromine (Kết tủa trắng 2,4,6-tribromoaniline)', en: 'Reaction of Aniline with Bromine Water (White 2,4,6-Tribromoaniline↓)' },
      shortTitle: { vi: 'Aniline + Nước Br₂ (Kết tủa trắng)', en: 'Aniline + Br₂ Water' },
      summary: { vi: 'Nhỏ vài giọt dd Aniline vào ống nghiệm chứa nước Br₂ → nước Br₂ mất màu ngay và tạo kết tủa trắng 2,4,6-tribromoaniline.', en: 'Add aniline drops to orange bromine water → instant decolorization with dense white 2,4,6-tribromoaniline precipitate.' },
      steps: {
        vi: [
          'Nhỏ nước Bromine (vàng cam) vào ống nghiệm trên giá đỡ.',
          'Nhỏ thêm vài giọt dung dịch Aniline (C₆H₅NH₂) vào ống nghiệm.',
          'Quan sát nước Br₂ mất màu và xuất hiện ngay kết tủa trắng đặc trưng.'
        ],
        en: [
          'Dispense orange bromine water into a test tube.',
          'Add a few drops of aniline solution.',
          'Watch instant decolorization and dense white 2,4,6-tribromoaniline precipitate.'
        ]
      },
      equations: ['C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ (trắng) + 3HBr'],
      phenomena: { vi: ['Nước bromine mất màu vàng cam lập tức, xuất hiện kết tủa trắng lắng xuống đáy ống.'], en: ['Orange bromine water immediately turns clear with white precipitate settling out.'] },
      conclusion: { vi: 'Nhóm –NH₂ hoạt hóa mạnh vòng benzene tương tự nhóm –OH, phản ứng dùng để nhận biết aniline.', en: 'The –NH₂ group strongly activates the aromatic ring toward instant tribromination.' },
      safety: { vi: 'Aniline độc khi tiếp xúc da, đậy nút cẩn thận.', en: 'Aniline is toxic; handle safely.' },
      targetGoals: ['aniline_br2_white'],
      reagents: ['Aniline', 'Br2_aq'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 175, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [{ chemId: 'Br2_aq', x: 430, y: 465 }, { chemId: 'Aniline', x: 540, y: 465 }],
        tools: [{ type: 'dropper', x: 365, y: 245 }, { type: 'dropper', x: 430, y: 245 }]
      }
    },

    {
      id: 'h12_b9_biuret',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 9 (tr. 45)',
      badge: { vi: 'Hóa 12 · Bài 9', en: 'Chem 12 · L9' },
      thumbType: 'protein_biuret',
      title: { vi: 'Phản ứng màu Biuret của Peptide / Protein (Lòng trắng trứng + Cu(OH)₂ → Màu tím)', en: 'Biuret Color Test for Peptides & Proteins (Deep Purple Complex)' },
      shortTitle: { vi: 'Phản ứng màu Biuret (Màu tím)', en: 'Biuret Test (Purple)' },
      summary: { vi: 'Cho dung dịch lòng trắng trứng tác dụng với Cu(OH)₂ trong môi trường kiềm NaOH → chuyển thành dung dịch phức màu tím đặc trưng (phản ứng Biuret).', en: 'Add egg white protein to alkaline Cu(OH)₂ to develop the signature deep purple-violet Biuret color.' },
      steps: {
        vi: [
          'Nhỏ dd NaOH và 1–2 lần dd CuSO₄ vào ống nghiệm để tạo kết tủa xanh lam Cu(OH)₂.',
          'Nhỏ dung dịch Lòng trắng trứng (Protein) vào ống nghiệm.',
          'Quan sát kết tủa tan và dung dịch chuyển sang màu tím đặc trưng của phản ứng Biuret!'
        ],
        en: [
          'Create sky-blue Cu(OH)₂ from NaOH + CuSO₄.',
          'Add egg white protein solution.',
          'Watch the solution turn vivid purple-violet (positive Biuret test)!'
        ]
      },
      equations: ['Peptide (≥ 2 liên kết peptit) / Protein + Cu(OH)₂ (OH⁻) → Phức màu tím đặc trưng'],
      phenomena: { vi: ['Dung dịch chuyển sang màu tím đặc trưng ngay ở nhiệt độ thường.'], en: ['The mixture develops an unmistakable deep violet-purple Biuret color at room temperature.'] },
      conclusion: { vi: 'Phản ứng màu Biuret là dấu hiệu nhận biết protein và các peptide từ tripeptide trở lên.', en: 'The Biuret reaction detects proteins and peptides with two or more peptide bonds.' },
      safety: { vi: 'Tránh để NaOH đặc dính vào tay.', en: 'Handle NaOH carefully.' },
      targetGoals: ['ppt_cuoh2', 'biuret_purple'],
      reagents: ['NaOH', 'CuSO4', 'EggWhite'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 165, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [{ chemId: 'NaOH', x: 405, y: 465 }, { chemId: 'CuSO4', x: 495, y: 465 }, { chemId: 'EggWhite', x: 585, y: 465 }],
        tools: [{ type: 'dropper', x: 360, y: 245 }, { type: 'dropper', x: 430, y: 245 }]
      }
    },

    {
      id: 'h12_b10_protein_hno3',
      topic: 'organic',
      grade: 'hoa12',
      lesson: 'Bài 10 (tr. 47)',
      badge: { vi: 'Hóa 12 · Bài 10', en: 'Chem 12 · L10' },
      thumbType: 'protein_biuret',
      title: { vi: 'Phản ứng đông tụ (nhiệt) và phản ứng màu với HNO₃ đặc của Protein', en: 'Thermal Coagulation & Xanthoproteic Yellow Color Test of Protein' },
      shortTitle: { vi: 'Đông tụ & Protein + HNO₃ đặc', en: 'Protein Coag. & HNO₃' },
      summary: { vi: 'So sánh 2 ống lòng trắng trứng: ống (1) đun nóng đông tụ trắng đục; ống (2) nhỏ HNO₃ đặc vừa đông tụ vừa chuyển sang màu vàng tươi.', en: 'Tube 1 coagulates white upon heating; Tube 2 with conc. HNO₃ coagulates and turns bright yellow (xanthoproteic test).' },
      steps: {
        vi: [
          'Nhỏ Lòng trắng trứng vào cả 2 ống nghiệm (1) và (2).',
          'Ống (1): Đặt vào Chậu nước nóng 72°C (hoặc hơ nóng trên đèn cồn) → đông tụ thành khối rắn trắng đục.',
          'Ống (2): Nhỏ vài giọt dd HNO₃ đặc → tạo kết tủa đông tụ màu vàng tươi đặc trưng!'
        ],
        en: [
          'Dispense egg white into tubes 1 and 2.',
          'Warm tube 1 in the 72°C water bath → white coagulation.',
          'Add conc. HNO₃ to tube 2 → bright yellow xanthoproteic precipitate!'
        ]
      },
      equations: ['Protein —t°→ Đông tụ trắng đục', 'Protein + HNO₃ (đặc) → Hợp chất rắn màu vàng tươi (nitro hóa vòng thơm)'],
      phenomena: { vi: ['Ống (1) đông tụ trắng đục; ống (2) xuất hiện kết tủa màu vàng tươi.'], en: ['Tube 1 forms white curds; tube 2 forms bright yellow solid protein.'] },
      conclusion: { vi: 'Protein bị đông tụ bởi nhiệt độ và phản ứng tạo màu vàng với HNO₃ đặc (nhờ gốc amino acid chứa vòng thơm).', en: 'Proteins thermally denature and give a yellow xanthoproteic reaction with conc. HNO₃.' },
      safety: { vi: 'HNO₃ đặc làm vàng da và ăn mòn mạnh — cẩn thận khi nhỏ giọt.', en: 'Conc. HNO₃ is corrosive and stains skin yellow.' },
      targetGoals: ['protein_coagulate', 'protein_hno3_yellow'],
      reagents: ['EggWhite', 'HNO3_conc'],
      quickTools: ['water_bath', 'spirit_lamp', 'matchbox', 'wooden_clamp', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 260, y: 465, mode: 'hot', temp: 72 }],
        spiritLamps: [{ x: 400, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 480, y: 465 }],
        bottles: [{ chemId: 'EggWhite', x: 560, y: 465 }, { chemId: 'HNO3_conc', x: 635, y: 465 }],
        tools: [{ type: 'dropper', x: 385, y: 245 }, { type: 'wooden_clamp', x: 465, y: 245 }]
      }
    },

    {
      id: 'h12_b15_lemon_cell',
      topic: 'electro',
      grade: 'hoa12',
      lesson: 'Bài 15 (tr. 75)',
      badge: { vi: 'Hóa 12 · Bài 15', en: 'Chem 12 · L15' },
      thumbType: 'lemon_cell',
      title: { vi: 'Lắp ráp Pin điện hóa: Pin Daniell (Cầu muối KCl) & Pin quả chanh', en: 'Galvanic Cell Assembly: Daniell Cell (KCl Salt Bridge) & Lemon Cell' },
      shortTitle: { vi: 'Pin điện hóa (Daniell & Chanh)', en: 'Daniell & Lemon Cell' },
      summary: { vi: 'Khảo sát Pin Daniell chuẩn SGK (Zn|ZnSO₄ || CuSO₄|Cu, E° = +1,10 V) với cầu muối KCl tháo lắp được & đảo cực đo, đồng thời chuyển sang chế độ Pin quả chanh (1 hoặc 2 quả mắc nối tiếp thắp sáng đèn LED!).', en: 'Explore the standard Daniell cell (Zn|ZnSO₄ || CuSO₄|Cu, +1.10 V) with removable KCl salt bridge and polarity flip, plus 1- or 2-lemon series cells lighting an LED!' },
      steps: {
        vi: [
          'Nhấn "ĐO" trên Vôn kế để đo sức điện động Pin Daniell Zn–Cu chuẩn (+1,10 V); thử nhấn "Cầu: CÓ/THÁO" để rút cầu muối KCl → hiệu điện thế tụt ngay về 0,00 V!',
          'Nhấn nút "±" trên Vôn kế để đảo chiều dây đo → Vôn kế hiện giá trị âm (−1,10 V).',
          'Nhấn nút chuyển chế độ "Daniell / Pin chanh" để thử Pin quả chanh với các cặp Zn–Cu / Fe–Cu / Al–Cu và bấm "2 quả" mắc nối tiếp thắp sáng bóng đèn LED!'
        ],
        en: [
          'Click "ĐO" on the Voltmeter to measure the standard Daniell cell EMF (+1.10 V); toggle the KCl salt bridge to see voltage drop to 0.00 V!',
          'Click "±" to reverse voltmeter leads and observe negative voltage (−1.10 V).',
          'Toggle "Daniell / Lemon" mode to test fruit cells (Zn–Cu, Fe–Cu, Al–Cu) and switch to 2 lemons in series to light up the LED!'
        ]
      },
      equations: ['Pin Daniell: Zn(s) | ZnSO₄ 1 M || CuSO₄ 1 M | Cu(s)   E°_pin = +1,10 V', 'Anode (−): Zn → Zn²⁺ + 2e⁻ | Cathode (+): Cu²⁺ + 2e⁻ → Cu'],
      phenomena: { vi: ['Pin Daniell đạt +1,10 V khi có cầu muối KCl (rút cầu muối về 0,00 V); 2 quả chanh mắc nối tiếp đạt ~1,90 V làm sáng đỏ bóng đèn LED!'], en: ['Daniell cell reads +1.10 V with KCl salt bridge (0.00 V when removed); 2 lemons in series (~1.90 V) illuminate the red LED!'] },
      conclusion: { vi: 'Cầu muối đóng kín mạch điện bằng dòng ion; suất điện động chuẩn phụ thuộc vào cặp oxi hóa – khử của hai điện cực.', en: 'The salt bridge completes the circuit via ion migration, and cell EMF depends on the electrode redox couples.' },
      safety: { vi: 'Không để hai thanh kim loại chạm trực tiếp vào nhau gây đoản mạch.', en: 'Keep the two metal electrodes separated to prevent short-circuiting.' },
      targetGoals: ['lemon_cell_measured'],
      reagents: [],
      quickTools: ['lemon_cell'],
      preset: {
        lemonCells: [{ x: 350, y: 465, mode: 'daniell', pair: 'Zn-Cu', connected: false, saltBridgeIn: true }]
      }
    },

    {
      id: 'h12_b16_elec_cuso4',
      topic: 'electro',
      grade: 'hoa12',
      lesson: 'Bài 16 (tr. 80)',
      badge: { vi: 'Hóa 12 · Bài 16', en: 'Chem 12 · L16' },
      thumbType: 'water_electrolysis',
      title: { vi: 'Điện phân dung dịch CuSO₄ 0,5 M với điện cực trơ than chì', en: 'Electrolysis of Aqueous CuSO₄ Solution (Inert Graphite Electrodes)' },
      shortTitle: { vi: 'Điện phân dd CuSO₄', en: 'CuSO₄ Electrolysis' },
      summary: { vi: 'Bật nguồn DC điện phân dd CuSO₄ xanh lam: kim loại đồng đỏ bám dày lên cực âm (cathode), khí O₂ thoát ra ở cực dương (anode) và màu xanh lam nhạt dần.', en: 'Electrolyze blue CuSO₄: reddish copper plates onto the cathode (−), O₂ bubbles rise at the anode (+), and the blue fades.' },
      steps: {
        vi: [
          'Nhấn nút ON màu đỏ trên hộp Nguồn điện DC để bắt đầu điện phân dung dịch CuSO₄ 0,5 M.',
          'Quan sát cực âm (−): lớp kim loại đồng màu đỏ cam phủ dần lên điện cực than chì.',
          'Quan sát cực dương (+): bọt khí O₂ không màu thoát ra liên tục; đồng thời màu xanh lam của dung dịch nhạt dần.'
        ],
        en: [
          'Click the DC Power Supply button to start electrolyzing 0.5 M CuSO₄.',
          'Watch reddish copper metal plate onto the negative cathode (−).',
          'Watch colorless O₂ bubbles rise from the positive anode (+) as the blue Cu²⁺ solution fades.'
        ]
      },
      equations: ['Cathode (−): Cu²⁺ + 2e⁻ → Cu↓ (đỏ bám cực âm)', 'Anode (+): 2H₂O → O₂↑ + 4H⁺ + 4e⁻', '2CuSO₄ + 2H₂O —đpdd→ 2Cu↓ + O₂↑ + 2H₂SO₄'],
      phenomena: { vi: ['Cực âm có lớp Cu đỏ cam bám lên; cực dương sủi bọt khí O₂; màu xanh lam dung dịch nhạt dần.'], en: ['Reddish Cu plates onto the cathode, colorless O₂ evolves at the anode, and solution blue fades.'] },
      conclusion: { vi: 'Điện phân dung dịch CuSO₄ với điện cực trơ thu được kim loại Cu ở cathode, khí O₂ ở anode và dd H₂SO₄.', en: 'Inert-electrode electrolysis of CuSO₄ yields metallic copper, oxygen gas, and sulfuric acid.' },
      safety: { vi: 'Tắt nguồn DC trước khi tháo điện cực.', en: 'Turn DC power OFF before handling electrodes.' },
      targetGoals: ['elec_cuso4_on'],
      reagents: ['CuSO4'],
      quickTools: ['electrolysis'],
      preset: {
        electrolysisUnits: [{ x: 350, y: 465, mode: 'CuSO4', style: 'beaker_cell', isOn: false, voltage: 6, h2Vol: 0, o2Vol: 0, copperPlate: 0 }]
      }
    },

    {
      id: 'h12_b16_elec_nacl',
      topic: 'electro',
      grade: 'hoa12',
      lesson: 'Bài 16 (tr. 81)',
      badge: { vi: 'Hóa 12 · Bài 16', en: 'Chem 12 · L16' },
      thumbType: 'water_electrolysis',
      title: { vi: 'Điện phân dung dịch NaCl bão hòa (Điều chế nước Javel tẩy màu)', en: 'Electrolysis of Brine (NaCl) — Making Bleaching Javel Water' },
      shortTitle: { vi: 'Điện phân NaCl (Nước Javel)', en: 'Brine Electrolysis (Bleach)' },
      summary: { vi: 'Điện phân dd NaCl bão hòa không màng ngăn tạo khí H₂ (cathode), Cl₂ (anode) hòa tan tạo nước Javel (NaCl + NaClO) có khả năng tẩy trắng giấy/cánh hoa màu.', en: 'Electrolyze saturated NaCl without a diaphragm to produce bleaching NaClO (Javel water) that bleaches colored paper.' },
      steps: {
        vi: [
          'Nhấn nút ON trên Nguồn điện DC để điện phân dung dịch NaCl bão hòa trong cốc thủy tinh 2 điện cực than chì (chế độ Không màng ngăn).',
          'Quan sát bọt khí H₂ (cathode) và Cl₂ (anode) hòa tan tạo nước Javel (NaCl + NaClO) làm tẩy trắng dần cánh hoa hồng nổi trong dung dịch!',
          'Nhấn nút "Màng ngăn: BẬT" để so sánh: có màng ngăn xốp sẽ tách riêng ngăn cathode hóa hồng (NaOH) và ngăn anode sinh khí Cl₂ theo đúng tỉ lệ mol H₂ : Cl₂ = 1 : 1!'
        ],
        en: [
          'Switch DC Power ON to electrolyze brine in the 2-graphite-rod beaker cell (Diaphragm OFF).',
          'Watch H₂ and Cl₂ react in solution to form bleaching Javel water (NaClO), turning the floating rose petal pure white!',
          'Click "Diaphragm: ON" to compare: the porous barrier separates alkaline pink cathode (NaOH) from yellow-green Cl₂ at the anode at a 1:1 H₂:Cl₂ ratio!'
        ]
      },
      equations: ['Không màng ngăn: NaCl + H₂O —đpdd→ NaClO (Nước Javel) + H₂↑', 'Có màng ngăn: 2NaCl + 2H₂O —đpdd (cmn)→ 2NaOH + H₂↑ + Cl₂↑ (tỉ lệ 1 : 1)'],
      phenomena: { vi: ['Không màng ngăn: cánh hoa hồng bị tẩy trắng bởi nước Javel (NaClO); Có màng ngăn: ngăn cathode hóa hồng (NaOH) và sinh khí H₂ : Cl₂ theo tỉ lệ 1 : 1!'], en: ['Without diaphragm: Javel water bleaches the rose petal white; with diaphragm: pink NaOH forms at cathode and 1:1 H₂:Cl₂ evolves!'] },
      conclusion: { vi: 'Điện phân dd NaCl không màng ngăn điều chế nước Javel; có màng ngăn sản xuất xút NaOH, khí Cl₂ và H₂.', en: 'Membrane-free brine electrolysis makes Javel bleach; adding a diaphragm produces NaOH, Cl₂, and H₂.' },
      safety: { vi: 'Thực hiện nơi thoáng khí vì có sinh lượng nhỏ khí Cl₂.', en: 'Operate in a well-ventilated space.' },
      targetGoals: ['elec_nacl_on'],
      reagents: ['NaCl_sat'],
      quickTools: ['electrolysis'],
      preset: {
        electrolysisUnits: [{ x: 350, y: 465, mode: 'NaCl', style: 'beaker_cell', diaphragm: false, isOn: false, voltage: 6, h2Vol: 0, o2Vol: 0 }]
      }
    },

    {
      id: 'h12_b19_metal_nonmetal',
      topic: 'metal',
      grade: 'hoa12',
      lesson: 'Bài 19 (tr. 91)',
      badge: { vi: 'Hóa 12 · Bài 19', en: 'Chem 12 · L19' },
      thumbType: 'fe_s_magnet',
      title: { vi: 'Kim loại tác dụng với Phi kim (Đốt dây Mg trong O₂ & Đun bột Al + S)', en: 'Metals Reacting with Nonmetals (Burning Mg & Heating Al + S)' },
      shortTitle: { vi: 'Kim loại + Phi kim (Mg, Al+S)', en: 'Mg + O₂ & Al + S' },
      summary: { vi: 'Đốt cháy dải Mg phát ánh sáng trắng chói lòa tạo bột trắng MgO và đun nóng hỗn hợp bột Al + S tạo Al₂S₃ tỏa nhiệt mãnh liệt.', en: 'Burn Mg with a blinding white glare (MgO) and ignite powdered Al + S to form Al₂S₃ exothermically.' },
      steps: {
        vi: [
          'Châm lửa đèn cồn bằng hộp diêm.',
          'Đưa đèn cồn vào dưới đáy ống nghiệm chứa hỗn hợp bột Al + S kẹp trên giá sắt → phản ứng tỏa nhiệt bùng sáng tạo Al₂S₃.',
          'Hoặc hơ dây Mg vào ngọn lửa đèn cồn rồi đưa vào bình khí O₂ → cháy sáng chói lòa tạo tro trắng MgO!'
        ],
        en: [
          'Light the spirit lamp.',
          'Heat the clamped tube of Al + S powder on the iron stand → bright exothermic formation of Al₂S₃.',
          'Or heat the Mg wire and plunge into O₂ for dazzling white combustion!'
        ]
      },
      equations: ['2Mg + O₂ —t°→ 2MgO (rắn trắng, ánh sáng chói)', '2Al + 3S —t°→ Al₂S₃ (tỏa nhiệt mạnh)'],
      phenomena: { vi: ['Mg cháy với ánh sáng trắng chói lòa để lại bột trắng MgO; hỗn hợp Al + S nóng đỏ rực tạo khối rắn Al₂S₃.'], en: ['Mg burns with brilliant white glare leaving white MgO; Al + S reacts brightly forming Al₂S₃.'] },
      conclusion: { vi: 'Hầu hết kim loại đều có tính khử mạnh, dễ nhường electron cho phi kim như O₂, S, Cl₂.', en: 'Metals act as reducing agents, readily donating electrons to nonmetals.' },
      safety: { vi: 'Không nhìn trực tiếp quá lâu vào ngọn lửa cháy sáng chói của Mg.', en: 'Avoid staring directly at burning magnesium glare.' },
      targetGoals: ['al_s_reaction', 'mg_o2_burn'],
      reagents: ['Al', 'S', 'Mg'],
      quickTools: ['iron_stand', 'spirit_lamp', 'matchbox', 'o2_jar', 'combustion_spoon', 'forceps'],
      preset: {
        ironStands: [{ x: 105, y: 465, clampY: 295, hasTube: true, tubeSolids: ['Al', 'S'] }],
        spiritLamps: [{ x: 257, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 355, y: 465 }],
        gasJars: [{ x: 545, y: 465, gasType: 'O2', hasWaterCushion: false, hasSandCushion: true }],
        combustionSpoons: [{ x: 445, y: 290, metal: 'Mg' }]
      }
    },

    {
      id: 'h12_b19_zn_h2so4',
      topic: 'metal',
      grade: 'hoa12',
      lesson: 'Bài 19 (tr. 92)',
      badge: { vi: 'Hóa 12 · Bài 19', en: 'Chem 12 · L19' },
      thumbType: 'h2_metal_acid',
      title: { vi: 'Kim loại tác dụng với dung dịch Acid loãng (Zn + H₂SO₄ 10%)', en: 'Active Metal with Dilute Acid (Zn + 10% H₂SO₄)' },
      shortTitle: { vi: 'Kẽm (Zn) + H₂SO₄ 10%', en: 'Zn + Dilute H₂SO₄' },
      summary: { vi: 'Cho hạt kẽm (Zn) tác dụng với dung dịch H₂SO₄ 10% → hạt kẽm tan dần và giải phóng dòng bọt khí H₂ không màu đều đặn.', en: 'React zinc granules with 10% H₂SO₄ for steady colorless H₂ bubble evolution.' },
      steps: {
        vi: [
          'Dùng thìa thủy tinh cho vài hạt kẽm (Zn) vào ống nghiệm.',
          'Dùng ống hút nhỏ dung dịch H₂SO₄ 10% vào ống nghiệm.',
          'Quan sát hạt kẽm tan dần kèm dòng bọt khí H₂ không màu thoát ra đều đặn.'
        ],
        en: [
          'Add zinc granules to a test tube.',
          'Dispense 10% H₂SO₄.',
          'Observe steady dissolution and colorless H₂ evolution.'
        ]
      },
      equations: ['Zn + H₂SO₄ (loãng) → ZnSO₄ + H₂↑'],
      phenomena: { vi: ['Hạt Zn tan dần, bọt khí H₂ không màu nổi liên tục từ bề mặt kim loại lên mặt thoáng.'], en: ['Zinc dissolves steadily with continuous colorless H₂ bubbles.'] },
      conclusion: { vi: 'Kim loại có thế điện cực chuẩn E° < 0 (đứng trước H) khử được ion H⁺ trong acid loãng thành khí H₂.', en: 'Metals with negative standard reduction potential reduce H⁺ in dilute acid to H₂.' },
      safety: { vi: 'Tránh lửa trần gần miệng ống đang thoát khí H₂.', en: 'Keep flames away from evolving H₂ gas.' },
      targetGoals: ['zn_acid'],
      reagents: ['Zn', 'H2SO4_10'],
      quickTools: ['test_tube', 'tube_rack', 'spatula', 'forceps', 'dropper'],
      preset: {
        racks: [{ x: 170, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [{ chemId: 'Zn', x: 430, y: 465 }, { chemId: 'H2SO4_10', x: 540, y: 465 }],
        tools: [{ type: 'spatula', x: 355, y: 245 }, { type: 'dropper', x: 420, y: 245 }, { type: 'forceps', x: 485, y: 245 }]
      }
    },

    {
      id: 'h12_b19_fe_cuso4',
      topic: 'metal',
      grade: 'hoa12',
      lesson: 'Bài 19 (tr. 93)',
      badge: { vi: 'Hóa 12 · Bài 19', en: 'Chem 12 · L19' },
      thumbType: 'metal_salt_displacement',
      title: { vi: 'Kim loại tác dụng với dung dịch muối (Đinh sắt sạch + CuSO₄ 1 M)', en: 'Metal–Salt Displacement (Clean Iron Nail in 1 M CuSO₄)' },
      shortTitle: { vi: 'Đinh sắt (Fe) + dd CuSO₄', en: 'Iron Nail + CuSO₄' },
      summary: { vi: 'Ngâm đinh sắt sạch trong dd CuSO₄ 1 M → lớp đồng kim loại màu đỏ cam bám đều lên sắt và màu xanh lam dung dịch nhạt dần.', en: 'Immerse clean iron in 1 M CuSO₄ to observe reddish Cu plating onto Fe as the blue fades.' },
      steps: {
        vi: [
          'Nhỏ dung dịch CuSO₄ màu xanh lam vào ống nghiệm.',
          'Dùng thìa/kẹp thả mảnh sắt (Fe) sạch vào dung dịch.',
          'Quan sát lớp đồng đỏ bám dần trên sắt và dung dịch chuyển dần từ xanh lam sang xanh lục nhạt.'
        ],
        en: [
          'Dispense blue CuSO₄ into a test tube.',
          'Add clean iron.',
          'Observe reddish copper plating onto Fe and the blue color fading.'
        ]
      },
      equations: ['Fe + CuSO₄ → FeSO₄ + Cu↓ (E°(Fe²⁺/Fe) = −0,44 V < E°(Cu²⁺/Cu) = +0,34 V)'],
      phenomena: { vi: ['Có lớp kim loại đồng màu đỏ cam bám lên bề mặt sắt; màu xanh lam dung dịch nhạt dần.'], en: ['Reddish copper coats the iron while the solution blue fades.'] },
      conclusion: { vi: 'Kim loại có thế điện cực nhỏ hơn đẩy được kim loại có thế điện cực lớn hơn ra khỏi dung dịch muối.', en: 'A metal with lower E° reduces cations of a metal with higher E°.' },
      safety: { vi: 'Đậy nắp lọ CuSO₄ sau khi lấy mẫu.', en: 'Recap CuSO₄ bottle promptly.' },
      targetGoals: ['fe_cuso4'],
      reagents: ['Fe_nail', 'CuSO4'],
      quickTools: ['test_tube', 'tube_rack', 'dropper', 'forceps'],
      preset: {
        racks: [{ x: 170, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [{ chemId: 'CuSO4', x: 430, y: 465 }, { chemId: 'Fe_nail', x: 540, y: 465 }],
        tools: [{ type: 'dropper', x: 365, y: 245 }, { type: 'forceps', x: 430, y: 245 }]
      }
    },

    {
      id: 'h12_b22_fe_corrosion',
      topic: 'electro',
      grade: 'hoa12',
      lesson: 'Bài 22 (tr. 103)',
      badge: { vi: 'Hóa 12 · Bài 22', en: 'Chem 12 · L22' },
      thumbType: 'corrosion_rust',
      title: { vi: 'Sự ăn mòn điện hóa của Sắt (Đinh sắt trong nước ẩm tiếp xúc không khí)', en: 'Electrochemical Corrosion (Rusting) of Iron in Moist Air' },
      shortTitle: { vi: 'Sự ăn mòn điện hóa sắt', en: 'Iron Corrosion (Rusting)' },
      summary: { vi: 'So sánh 3 ống nghiệm (tua nhanh 4×): Ống (1) Đinh Fe trong nước sôi phủ lớp dầu (KHÔNG gỉ), Ống (2) Đinh Fe đơn trong dd NaCl (gỉ chậm), Ống (3) Đinh Fe quấn dây đồng Cu trong dd NaCl (ăn mòn điện hóa gỉ cực nhanh + hiện xanh Turnbull với K₃[Fe(CN)₆])!', en: 'Compare 3 tubes at 4× speed: Tube 1 Fe nail under oil seal (0% rust), Tube 2 plain Fe nail in NaCl (slow rust), Tube 3 Cu-wrapped Fe nail in NaCl (rapid electrochemical corrosion + Turnbull blue with K₃[Fe(CN)₆])!' },
      steps: {
        vi: [
          'Nhỏ dd NaCl vào ống (2) và ống (3); dùng Panh thả đinh Fe sạch vào ống (1) phủ dầu & ống (2), và thả Đinh Fe quấn dây Cu vào ống (3).',
          'Chọn tốc độ **4×** để tua nhanh thời gian 3 ngày và so sánh: ống (3) Fe–Cu gỉ nâu đỏ nhanh gấp ~4 lần ống (2), trong khi ống (1) phủ dầu không gỉ!',
          'Nhỏ thêm vài giọt K₃[Fe(CN)₆] vào ống (3) để nhận biết ion Fe²⁺ bằng màu xanh Turnbull đặc trưng!'
        ],
        en: [
          'Add NaCl to tubes 2 and 3; use forceps to place Fe nails in oil-sealed tube 1 & tube 2, and the Cu-wrapped Fe nail in tube 3.',
          'Switch speed to 4× and compare: Cu-wrapped Fe corrodes ~4× faster than plain Fe, while oil-sealed tube 1 does not rust!',
          'Add K₃[Fe(CN)₆] drops to tube 3 to confirm Fe²⁺ via deep Turnbull blue!'
        ]
      },
      equations: ['Cặp pin điện hóa Fe–Cu trong NaCl: Anode (−) Fe → Fe²⁺ + 2e⁻ | Cathode (+) O₂ + 2H₂O + 4e⁻ → 4OH⁻', 'Fe²⁺ + [Fe(CN)₆]³⁻ → Phức xanh Turnbull'],
      phenomena: { vi: ['Ống (1) phủ dầu: 0% gỉ; Ống (2) Fe đơn: gỉ chậm; Ống (3) Fe quấn Cu: ăn mòn điện hóa cực nhanh tạo nhiều gỉ nâu đỏ và xanh Turnbull khi thêm K₃[Fe(CN)₆]!'], en: ['Oil-sealed tube 1 stays clean; plain Fe rusts slowly; Cu-wrapped Fe corrodes rapidly and turns Turnbull blue with K₃[Fe(CN)₆]!'] },
      conclusion: { vi: 'Khi Fe tiếp xúc với kim loại kém hoạt động hơn (Cu) trong dung dịch chất điện li (NaCl), xảy ra ăn mòn điện hóa với tốc độ nhanh gấp nhiều lần.', en: 'Direct contact between Fe and less-active Cu in an electrolyte accelerates corrosion via galvanic action.' },
      safety: { vi: 'Bật tốc độ 4× giúp quan sát nhanh quá trình ăn mòn điện hóa.', en: 'Use 4× speed for classroom time-lapse viewing.' },
      targetGoals: ['fe_rusting'],
      reagents: ['Fe_nail', 'Fe_Cu_nail', 'NaCl', 'K3FeCN6'],
      quickTools: ['test_tube', 'tube_rack', 'forceps', 'dropper'],
      preset: {
        racks: [
          { x: 95, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ liquidVol: 48, reagents: { H2O: 8 }, isOilCovered: true, tubeLabel: 'Phủ dầu' }, { tubeLabel: 'Fe đơn' }] },
          { x: 240, y: 465, slots: 2, tubes: [true, false], tubePresets: [{ tubeLabel: 'Fe–Cu' }] }
        ],
        bottles: [
          { chemId: 'Fe_nail', x: 375, y: 465 },
          { chemId: 'Fe_Cu_nail', x: 455, y: 465 },
          { chemId: 'NaCl', x: 535, y: 465 },
          { chemId: 'K3FeCN6', x: 615, y: 465 }
        ],
        tools: [{ type: 'forceps', x: 350, y: 245 }, { type: 'dropper', x: 420, y: 245 }]
      }
    },

    {
      id: 'h12_b22_cathodic_protection',
      topic: 'electro',
      grade: 'hoa12',
      lesson: 'Bài 22 (tr. 104)',
      badge: { vi: 'Hóa 12 · Bài 22', en: 'Chem 12 · L22' },
      thumbType: 'corrosion_rust',
      title: { vi: 'Bảo vệ Sắt bằng phương pháp điện hóa (Gắn Zn hy sinh chống gỉ)', en: 'Cathodic Protection of Iron Using Sacrificial Zinc (Zn)' },
      shortTitle: { vi: 'Bảo vệ sắt bằng kẽm (Zn)', en: 'Cathodic Protection (Zn)' },
      summary: { vi: 'So sánh 2 ống nước máy: ống (1) chỉ có Fe bị gỉ nâu đỏ; ống (2) có Fe gắn cùng Zn thì Zn bị ăn mòn thay (anode hy sinh) giúp sắt luôn sáng bóng!', en: 'Compare Fe alone (rusts brown) vs Fe + sacrificial Zn (Zn corrodes preferentially, keeping Fe rust-free!).' },
      steps: {
        vi: [
          'Ống (1): Cho mảnh Fe + Nước máy; Ống (2): Cho cả mảnh Fe và hạt Zn (gắn chung) + Nước máy.',
          'Chọn tốc độ **4×** để tua nhanh thời gian 3 ngày.',
          'So sánh: ống (1) sắt bị gỉ nâu đỏ rõ rệt; ống (2) kẽm đóng vai trò cực âm hy sinh giúp sắt hoàn toàn KHÔNG bị gỉ!'
        ],
        en: [
          'Tube 1: Fe + tap water; Tube 2: Fe + Zn together + tap water.',
          'Switch speed to 4× to time-lapse corrosion.',
          'Tube 1 rusts noticeably, while Tube 2 protects Fe via sacrificial Zn oxidation!'
        ]
      },
      equations: ['Do E°(Zn²⁺/Zn) = −0,76 V < E°(Fe²⁺/Fe) = −0,44 V → Zn bị oxi hóa thay cho Fe (phương pháp điện hóa)'],
      phenomena: { vi: ['Ống (1) có lớp gỉ nâu đỏ bám dày trên Fe; ống (2) đinh sắt vẫn sạch sáng nhờ có Zn bảo vệ.'], en: ['Tube 1 forms rust-brown oxide; Tube 2 keeps the iron clean while Zn acts as sacrificial anode.'] },
      conclusion: { vi: 'Gắn kim loại hoạt động hơn (như Zn, Mg) vào vỏ tàu thép là phương pháp bảo vệ điện hóa cực kỳ hiệu quả.', en: 'Attaching a more active metal (Zn/Mg) cathodically protects steel structures from rust.' },
      safety: { vi: 'Dùng tốc độ 4× để so sánh nhanh 2 ống nghiệm song song.', en: 'Use 4× speed to compare both tubes side by side.' },
      targetGoals: ['fe_rusting', 'cathodic_protected'],
      reagents: ['Fe_nail', 'Fe_Zn_nail', 'NaCl'],
      quickTools: ['test_tube', 'tube_rack', 'forceps', 'dropper'],
      preset: {
        racks: [{ x: 165, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: 'Fe đơn' }, { tubeLabel: 'Fe–Zn' }] }],
        bottles: [{ chemId: 'Fe_nail', x: 405, y: 465 }, { chemId: 'Fe_Zn_nail', x: 495, y: 465 }, { chemId: 'NaCl', x: 585, y: 465 }],
        tools: [{ type: 'forceps', x: 360, y: 245 }, { type: 'dropper', x: 430, y: 245 }]
      }
    },

    {
      id: 'h12_b24_group1a_reactions',
      topic: 'metal',
      grade: 'hoa12',
      lesson: 'Bài 24 (tr. 111)',
      badge: { vi: 'Hóa 12 · Bài 24', en: 'Chem 12 · L24' },
      thumbType: 'na_water_phenolphthalein',
      title: { vi: 'Nguyên tố nhóm IA: Li, Na, K tác dụng với Nước, O₂ và Cl₂', en: 'Group IA Alkali Metals: Li, Na, K Reactivity with Water, O₂ & Cl₂' },
      shortTitle: { vi: 'Nhóm IA: Li, Na, K + H₂O', en: 'Alkali Metals Li, Na, K' },
      summary: { vi: 'Thả lần lượt Li, Na, K vào chậu nước có Phenolphthalein để so sánh mức độ phản ứng tăng dần Li < Na < K (K bùng tia lửa tím rực rỡ!).', en: 'Compare Li (brisk fizzing), Na (melts & darts fast), and K (violent reaction with lilac sparks!) in water + phenolphthalein.' },
      steps: {
        vi: [
          'Nhỏ Phenolphthalein vào chậu nước lạnh; dùng Panh gắp từng mẩu Li, Na, K thấm khô dầu trên Giấy thấm rồi thả vào nước → mức độ mãnh liệt tăng mạnh Li < Na < K (K bùng lửa tím)!',
          'Mở đèn cồn, hơ nóng muỗng đốt có kim loại kiềm rồi đưa vào Bình khí O₂ hoặc Bình tam giác Cl₂ (lót cát khô + bông tẩm NaOH) → bùng cháy sáng chói tạo khói trắng oxide/chloride!'
        ],
        en: [
          'Add phenolphthalein to the cold trough; use forceps to blot Li, Na, and K on filter paper and drop into water → reactivity escalates Li < Na < K (K ignites lilac)!',
          'Heat alkali metal on the combustion spoon over the spirit lamp and lower into the O₂ or Cl₂ flask (dry sand + NaOH cotton) to observe vigorous combustion!'
        ]
      },
      equations: ['2M + 2H₂O → 2MOH + H₂↑  (Li < Na < K)', '2Na + Cl₂ —t°→ 2NaCl (khói trắng)', '4Li + O₂ —t°→ 2Li₂O'],
      phenomena: { vi: ['Với H₂O: Li sủi êm, Na nóng chảy chạy 2D có vệt hồng, K cháy bùng lửa tím hoa cà; với O₂ & Cl₂: kim loại kiềm cháy sáng rực tạo khói trắng!'], en: ['In water: Li fizzes, Na darts in 2D with pink wake, K ignites lilac; in O₂ & Cl₂: alkali metals burn brilliantly!'] },
      conclusion: { vi: 'Trong nhóm IA đi từ Li → Na → K, bán kính nguyên tử tăng nên tính khử tăng mạnh khi tác dụng với H₂O, O₂ và Cl₂.', en: 'Down Group IA (Li → Na → K), reducing strength increases sharply toward H₂O, O₂, and Cl₂.' },
      safety: { vi: 'Luôn lấy mẩu cực nhỏ Li, Na, K bằng Panh gắp và thấm dầu trên giấy lọc trước khi thử!', en: 'Always handle tiny alkali pieces with forceps and blot mineral oil on filter paper!' },
      targetGoals: ['li_water', 'na_water', 'k_water'],
      reagents: ['Li', 'Na', 'K', 'Phenolphthalein'],
      quickTools: ['cold_trough', 'o2_jar', 'cl2_jar', 'combustion_spoon', 'spirit_lamp', 'matchbox', 'forceps', 'filter_paper', 'dropper'],
      preset: {
        waterBaths: [{ x: 145, y: 465, mode: 'cold', temp: 25 }],
        gasJars: [{ x: 305, y: 465, gasType: 'Cl2', shape: 'erlenmeyer', hasWaterCushion: false, hasSandCushion: true }],
        spiritLamps: [{ x: 405, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 478, y: 465 }],
        combustionSpoons: [{ x: 350, y: 270, metal: 'Na' }],
        accessories: [{ type: 'filter_paper', x: 220, y: 345 }],
        bottles: [
          { chemId: 'Li', x: 545, y: 465 },
          { chemId: 'Na', x: 605, y: 465 },
          { chemId: 'K', x: 665, y: 465 },
          { chemId: 'Phenolphthalein', x: 575, y: 345 }
        ],
        tools: [{ type: 'forceps', x: 440, y: 240 }, { type: 'dropper', x: 505, y: 240 }]
      }
    },

    {
      id: 'h12_b24_flame_test',
      topic: 'metal',
      grade: 'hoa12',
      lesson: 'Bài 24 (tr. 112)',
      badge: { vi: 'Hóa 12 · Bài 24', en: 'Chem 12 · L24' },
      thumbType: 'flame_test',
      title: { vi: 'Phân biệt các ion kim loại kiềm Li⁺, Na⁺, K⁺ bằng màu ngọn lửa', en: 'Flame Test Identification of Alkali Ions (Li⁺, Na⁺, K⁺)' },
      shortTitle: { vi: 'Thử màu ngọn lửa Li⁺, Na⁺, K⁺', en: 'Flame Test: Li⁺, Na⁺, K⁺' },
      summary: { vi: 'Nhúng dây Platinum vào các dung dịch bão hòa LiCl, NaCl, KCl rồi đưa vào ngọn lửa đèn cồn → ngọn lửa đổi sang đỏ tía (Li⁺), vàng tươi (Na⁺) và tím hoa cà (K⁺).', en: 'Dip the platinum wire in LiCl, NaCl, and KCl solutions and hold in the flame to see crimson (Li⁺), golden-yellow (Na⁺), and lilac (K⁺).' },
      steps: {
        vi: [
          'Châm lửa đèn cồn và mở nút các lọ HCl đặc (rửa dây), LiCl, NaCl bão hòa và KCl.',
          'Nhúng đầu Dây Platinum vào từng muối rồi đưa vào ngọn lửa đèn cồn: vùng lửa phía trên vòng dây đổi sang đỏ tía (Li⁺), vàng tươi (Na⁺) và tím hoa cà (K⁺)!',
          'Nhớ nhúng rửa vòng dây Pt vào HCl đặc và đốt sạch giữa các mẫu (nếu còn bám Na⁺ sẽ át màu tím của K⁺ — có thể kéo Kính lọc Coban xanh che trước lửa để lọc ánh vàng Na⁺)!'
        ],
        en: [
          'Light the spirit lamp and uncap conc. HCl (rinse), LiCl, NaCl, and KCl.',
          'Dip the Pt wire loop into each salt and hold in the flame: upper flame turns crimson (Li⁺), golden-yellow (Na⁺), and lilac (K⁺)!',
          'Rinse the loop in conc. HCl between tests (otherwise Na⁺ masks K⁺ — or hold the blue Cobalt Glass filter in front of the flame to view pure lilac K⁺)!'
        ]
      },
      equations: ['Li⁺ → Đỏ tía (crimson)', 'Na⁺ → Vàng tươi (golden yellow)', 'K⁺ → Tím hoa cà (lilac, nhìn rõ qua kính Coban)'],
      phenomena: { vi: ['Vùng ngọn lửa phía trên vòng dây Pt phát màu đặc trưng rực rỡ của từng ion; rửa dây bằng HCl đặc tránh nhiễm tạp Na⁺!'], en: ['The flame above the Pt loop takes on vivid atomic emission colors; rinsing in conc. HCl avoids Na⁺ contamination!'] },
      conclusion: { vi: 'Phép thử màu ngọn lửa kèm bước rửa HCl đặc và kính Coban nhận biết chính xác các ion kim loại kiềm.', en: 'Flame tests with HCl cleaning and cobalt glass reliably identify Group IA ions.' },
      safety: { vi: 'Cẩn thận với HCl đặc rửa dây; tắt đèn cồn bằng nắp thủy tinh sau khi hoàn thành.', en: 'Handle conc. HCl carefully and cap the spirit lamp when finished.' },
      targetGoals: ['flame_li', 'flame_na', 'flame_k'],
      reagents: ['HCl_conc', 'LiCl', 'NaCl_sat', 'KCl'],
      quickTools: ['pt_wire', 'cobalt_glass', 'spirit_lamp', 'matchbox'],
      preset: {
        spiritLamps: [{ x: 205, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 100, y: 465 }],
        ptWires: [{ x: 315, y: 265 }],
        accessories: [{ type: 'cobalt_glass', x: 315, y: 455 }],
        bottles: [
          { chemId: 'HCl_conc', x: 410, y: 465 },
          { chemId: 'LiCl', x: 485, y: 465 },
          { chemId: 'NaCl_sat', x: 560, y: 465 },
          { chemId: 'KCl', x: 635, y: 465 }
        ]
      }
    },

    {
      id: 'h12_b25_caso4_baso4',
      topic: 'acid_base',
      grade: 'hoa12',
      lesson: 'Bài 25 (tr. 120)',
      badge: { vi: 'Hóa 12 · Bài 25', en: 'Chem 12 · L25' },
      thumbType: 'salt_double_displacement',
      title: { vi: 'So sánh độ tan giữa Calcium sulfate (CaSO₄) và Barium sulfate (BaSO₄)', en: 'Solubility Comparison of CaSO₄ vs BaSO₄ (Group IIA Sulfates)' },
      shortTitle: { vi: 'So sánh độ tan CaSO₄ & BaSO₄', en: 'CaSO₄ vs BaSO₄ Solubility' },
      summary: { vi: 'Nhỏ từ từ CuSO₄ 1 M vào 2 ống chứa CaCl₂ 1 M và BaCl₂ 1 M → ống BaCl₂ xuất hiện kết tủa trắng dày ngay từ giọt đầu, ống CaCl₂ ít tan nên chỉ vẩn đục nhẹ khi nhỏ nhiều.', en: 'Add CuSO₄ dropwise to CaCl₂ vs BaCl₂: BaSO₄ precipitates densely on the first drop, while CaSO₄ clouds faintly only at higher concentration.' },
      steps: {
        vi: [
          'Nhỏ dd CaCl₂ vào ống (1) và dd BaCl₂ vào ống (2).',
          'Nhỏ từ từ từng lần dd CuSO₄ vào cả hai ống và so sánh.',
          'Quan sát: BaSO₄ kết tủa trắng dày ngay lập tức, chứng tỏ độ tan muối sulfate nhóm IIA giảm dần từ Ca²⁺ → Ba²⁺!'
        ],
        en: [
          'Dispense CaCl₂ into tube 1 and BaCl₂ into tube 2.',
          'Add CuSO₄ dropwise to both.',
          'BaSO₄ precipitates immediately and densely, showing decreasing sulfate solubility down Group IIA.'
        ]
      },
      equations: ['Ba²⁺ + SO₄²⁻ → BaSO₄↓ (rất ít tan, kết tủa ngay)', 'Ca²⁺ + SO₄²⁻ → CaSO₄↓ (ít tan, chỉ vẩn đục khi nồng độ đủ lớn)'],
      phenomena: { vi: ['Ống BaCl₂ xuất hiện kết tủa trắng dày ngay lập tức; ống CaCl₂ ban đầu vẫn trong, nhỏ nhiều mới vẩn đục nhẹ.'], en: ['BaCl₂ forms instant heavy white BaSO₄; CaCl₂ clouds only slightly after several additions.'] },
      conclusion: { vi: 'Độ tan của các muối sulfate nhóm IIA giảm dần từ MgSO₄ (tan tốt) → CaSO₄ (ít tan) → BaSO₄ (không tan).', en: 'Group IIA sulfate solubility decreases down the group: MgSO₄ > CaSO₄ > BaSO₄.' },
      safety: { vi: 'Muối BaCl₂ độc, đóng nắp kín sau khi sử dụng.', en: 'Recap toxic BaCl₂ after use.' },
      targetGoals: ['ppt_baso4', 'ppt_caso4'],
      reagents: ['CaCl2', 'BaCl2', 'CuSO4', 'Na2SO4'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 150, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ darkBackdrop: true }, { darkBackdrop: true }] }],
        bottles: [{ chemId: 'CaCl2', x: 375, y: 465 }, { chemId: 'BaCl2', x: 455, y: 465 }, { chemId: 'CuSO4', x: 535, y: 465 }, { chemId: 'Na2SO4', x: 615, y: 465 }],
        tools: [{ type: 'dropper', x: 350, y: 245 }, { type: 'dropper', x: 420, y: 245 }]
      }
    },

    {
      id: 'h12_b25_ions_group2a',
      topic: 'acid_base',
      grade: 'hoa12',
      lesson: 'Bài 25 (tr. 122)',
      badge: { vi: 'Hóa 12 · Bài 25', en: 'Chem 12 · L25' },
      thumbType: 'salt_double_displacement',
      title: { vi: 'Phân biệt từng ion riêng rẽ: Ca²⁺, Ba²⁺, SO₄²⁻ và CO₃²⁻', en: 'Qualitative Identification of Ca²⁺, Ba²⁺, SO₄²⁻ & CO₃²⁻ Ions' },
      shortTitle: { vi: 'Nhận biết Ca²⁺, Ba²⁺, SO₄²⁻, CO₃²⁻', en: 'Identify Group IIA Ions' },
      summary: { vi: 'Dùng Na₂SO₄ nhận biết Ba²⁺ (kết tủa trắng ngay) so với Ca²⁺; dùng CaCl₂ + Na₂CO₃ tạo kết tủa CaCO₃↓ rồi hòa tan sủi bọt khí CO₂ bằng HCl.', en: 'Identify Ba²⁺ vs Ca²⁺ with Na₂SO₄, and confirm CO₃²⁻ by precipitating white CaCO₃ and dissolving it in HCl with CO₂ bubbles.' },
      steps: {
        vi: [
          'Ống (1) CaCl₂ + Na₂SO₄ vs Ống (2) BaCl₂ + Na₂SO₄ → BaSO₄ kết tủa dày ngay lập tức.',
          'Ống (3): Trộn CaCl₂ + Na₂CO₃ → tạo kết tủa trắng CaCO₃.',
          'Nhỏ tiếp dd HCl vào ống (3) → kết tủa trắng CaCO₃ tan hết kèm sủi bọt khí CO₂!'
        ],
        en: [
          'Compare Na₂SO₄ added to CaCl₂ (tube 1) vs BaCl₂ (tube 2).',
          'Tube 3: Mix CaCl₂ + Na₂CO₃ → white CaCO₃ precipitate.',
          'Add HCl to tube 3 → CaCO₃ dissolves with brisk CO₂ bubbles!'
        ]
      },
      equations: ['Ba²⁺ + SO₄²⁻ → BaSO₄↓', 'Ca²⁺ + CO₃²⁻ → CaCO₃↓ (trắng)', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑'],
      phenomena: { vi: ['BaSO₄ kết tủa không tan trong acid; CaCO₃ kết tủa trắng tan nhanh trong HCl sủi bọt khí CO₂.'], en: ['BaSO₄ is acid-insoluble; white CaCO₃ dissolves rapidly in HCl with CO₂ gas.'] },
      conclusion: { vi: 'Kết hợp thuốc thử tạo kết tủa và độ tan trong acid giúp nhận biết chính xác các ion nhóm IIA và anion đi kèm.', en: 'Combining precipitation and acid-solubility tests cleanly separates these ions.' },
      safety: { vi: 'Đậy nắp tất cả các lọ hóa chất sau khi thao tác.', en: 'Recap all bottles after use.' },
      targetGoals: ['ppt_baso4', 'ppt_caco3_dissolve'],
      reagents: ['CaCl2', 'BaCl2', 'Na2SO4', 'Na2CO3_aq', 'HCl'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [
          { x: 100, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ darkBackdrop: true, tubeLabel: '1' }, { darkBackdrop: true, tubeLabel: '2' }] },
          { x: 250, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ darkBackdrop: true, tubeLabel: '3' }, { darkBackdrop: true, tubeLabel: '4' }] }
        ],
        bottles: [
          { chemId: 'CaCl2', x: 380, y: 465 },
          { chemId: 'BaCl2', x: 450, y: 465 },
          { chemId: 'Na2SO4', x: 520, y: 465 },
          { chemId: 'Na2CO3_aq', x: 590, y: 465 },
          { chemId: 'HCl', x: 660, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 350, y: 245 }, { type: 'dropper', x: 420, y: 245 }]
      }
    },

    {
      id: 'h12_b27_kmno4_fe2',
      topic: 'acid_base',
      grade: 'hoa12',
      lesson: 'Bài 27 (tr. 132)',
      badge: { vi: 'Hóa 12 · Bài 27', en: 'Chem 12 · L27' },
      thumbType: 'neutralization_titration',
      title: { vi: 'Chuẩn độ oxi hóa – khử: Xác định hàm lượng Fe(II) bằng dd thuốc tím KMnO₄', en: 'Redox Titration of Fe(II) Using Purple KMnO₄ Solution' },
      shortTitle: { vi: 'Chuẩn độ Fe²⁺ bằng KMnO₄', en: 'Fe²⁺ + KMnO₄ Titration' },
      summary: { vi: 'Dùng Burette 25 mL chứa KMnO₄ 0,02 M chuẩn độ 10,0 mL FeSO₄ trong môi trường H₂SO₄ 10% đựng trong Bình tam giác đặt trên giấy trắng; đọc mép trên mặt thoáng KMnO₄ và dừng tại màu hồng nhạt bền 20s!', en: 'Use a 25 mL Burette containing purple 0.02 M KMnO₄ (read at the UPPER meniscus edge!) to titrate 10.0 mL acidic FeSO₄ in an Erlenmeyer flask on white paper until a faint persistent pink endpoint!' },
      steps: {
        vi: [
          'Dùng Pipette bầu 10 mL lấy 10,0 mL dd FeSO₄ cho vào Bình tam giác 100 mL đặt trên tờ giấy trắng; thêm khoảng 5 mL H₂SO₄ 10% (môi trường acid).',
          'Nhấn khóa Burette 25 mL chứa KMnO₄ 0,02 M nhỏ từ từ vào bình tam giác (lưu ý: kính lúp hiển thị đọc MÉP TRÊN mặt thoáng đối với dung dịch tím đậm KMnO₄!).',
          'Khóa ngay khi vừa xuất hiện màu hồng nhạt bền 20 giây (~10,0 mL), nhấn "Ghi" lưu V₁, V₂, V₃ để tính C(FeSO₄)!'
        ],
        en: [
          'Pipette 10.0 mL FeSO₄ into the 100 mL Erlenmeyer flask on white paper and acidify with 10% H₂SO₄.',
          'Open the 25 mL burette stopcock (0.02 M KMnO₄) dropwise while reading the UPPER meniscus edge in the zoom loupe!',
          'Stop at the first faint pink persisting for 20 seconds (~10.0 mL) and click "Record" to log V₁, V₂, V₃!'
        ]
      },
      equations: ['10FeSO₄ + 2KMnO₄ + 8H₂SO₄ → 5Fe₂(SO₄)₃ + K₂SO₄ + 2MnSO₄ + 8H₂O'],
      phenomena: { vi: ['Các giọt tím KMnO₄ mất màu ngay khi rơi vào FeSO₄/H₂SO₄; tại điểm tương đương (~10,0 mL) xuất hiện màu hồng phấn nhạt bền 20 giây!'], en: ['Purple KMnO₄ decolorizes immediately until the equivalence point (~10.0 mL) turns faint persistent pink!'] },
      conclusion: { vi: 'Dung dịch KMnO₄ tự đóng vai trò chất chỉ thị; do màu tím sẫm nên đọc thể tích ở mép trên vạch burette.', en: 'KMnO₄ acts as a self-indicator and is read from the upper edge of the meniscus due to its opacity.' },
      safety: { vi: 'KMnO₄ dễ làm ố tím da tay và bàn thí nghiệm; chỉ dùng khóa Teflon với KMnO₄.', en: 'Avoid spilling KMnO₄; use a PTFE stopcock burette.' },
      targetGoals: ['fe2_kmno4_titration'],
      reagents: ['FeSO4', 'H2SO4_10', 'KMnO4_002'],
      quickTools: ['burette', 'pipette', 'erlenmeyer', 'dropper'],
      preset: {
        burettes: [{ x: 220, y: 465, titrant: 'KMnO4_002', trueEquivMl: 10.0 }],
        beakers: [{ x: 238, y: 451, kind: 'erlenmeyer', maxMl: 100, hasWhitePaper: true, titrationMode: 'kmno4', label: 'FeSO₄/H⁺' }],
        bottles: [
          { chemId: 'FeSO4', x: 410, y: 465 },
          { chemId: 'H2SO4_10', x: 495, y: 465 },
          { chemId: 'KMnO4_002', x: 580, y: 465 }
        ],
        tools: [{ type: 'pipette', x: 375, y: 245 }, { type: 'dropper', x: 450, y: 245 }]
      }
    },

    {
      id: 'h12_b27_cu2_fe3_test',
      topic: 'acid_base',
      grade: 'hoa12',
      lesson: 'Bài 27 (tr. 133)',
      badge: { vi: 'Hóa 12 · Bài 27', en: 'Chem 12 · L27' },
      thumbType: 'salt_double_displacement',
      title: { vi: 'Nhận biết riêng biệt hai ion kim loại chuyển tiếp Cu²⁺ và Fe³⁺ bằng NaOH', en: 'Identify Transition Metal Ions Cu²⁺ & Fe³⁺ Using NaOH' },
      shortTitle: { vi: 'Nhận biết Cu²⁺ & Fe³⁺ (NaOH)', en: 'Identify Cu²⁺ & Fe³⁺' },
      summary: { vi: 'Nhỏ dd NaOH vào FeCl₃ (kết tủa nâu đỏ Fe(OH)₃) và vào CuSO₄ (kết tủa xanh lam Cu(OH)₂) để phân biệt hai ion chuyển tiếp đặc trưng.', en: 'Distinguish Fe³⁺ (rust-brown Fe(OH)₃↓) from Cu²⁺ (sky-blue Cu(OH)₂↓) using aqueous NaOH.' },
      steps: {
        vi: [
          'Nhỏ dd FeCl₃ vàng nâu vào ống (1) và dd CuSO₄ xanh lam vào ống (2).',
          'Nhỏ vài giọt dd NaOH vào cả hai ống nghiệm.',
          'Quan sát kết tủa nâu đỏ Fe(OH)₃ ở ống (1) và kết tủa xanh lam Cu(OH)₂ ở ống (2).'
        ],
        en: [
          'Add amber FeCl₃ to tube 1 and sky-blue CuSO₄ to tube 2.',
          'Dispense NaOH into both tubes.',
          'Observe rust-brown Fe(OH)₃↓ in tube 1 and sky-blue Cu(OH)₂↓ in tube 2.'
        ]
      },
      equations: ['Fe³⁺ + 3OH⁻ → Fe(OH)₃↓ (nâu đỏ)', 'Cu²⁺ + 2OH⁻ → Cu(OH)₂↓ (xanh lam)'],
      phenomena: { vi: ['Ống (1) xuất hiện kết tủa nâu đỏ Fe(OH)₃; ống (2) xuất hiện kết tủa xanh lam Cu(OH)₂.'], en: ['Rust-brown Fe(OH)₃ forms in tube 1 and sky-blue Cu(OH)₂ forms in tube 2.'] },
      conclusion: { vi: 'Các ion kim loại chuyển tiếp thường tạo dung dịch và kết tủa hydroxide có màu sắc rất đặc trưng.', en: 'Transition metal ions produce distinctly colored solutions and hydroxide precipitates.' },
      safety: { vi: 'Đậy kín nút lọ NaOH sau khi thao tác.', en: 'Recap NaOH bottle after use.' },
      targetGoals: ['ppt_feoh3', 'ppt_cuoh2'],
      reagents: ['FeCl3', 'CuSO4', 'FeSO4', 'NaOH'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [
          { x: 95, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: 'Fe³⁺' }, { tubeLabel: 'Cu²⁺' }] },
          { x: 240, y: 465, slots: 2, tubes: [true, false], tubePresets: [{ tubeLabel: 'Fe²⁺' }] }
        ],
        bottles: [{ chemId: 'FeCl3', x: 380, y: 465 }, { chemId: 'CuSO4', x: 455, y: 465 }, { chemId: 'FeSO4', x: 530, y: 465 }, { chemId: 'NaOH', x: 605, y: 465 }],
        tools: [{ type: 'dropper', x: 360, y: 245 }, { type: 'dropper', x: 430, y: 245 }]
      }
    },

    {
      id: 'h12_b29_cu_complexes',
      topic: 'acid_base',
      grade: 'hoa12',
      lesson: 'Bài 29 (tr. 139)',
      badge: { vi: 'Hóa 12 · Bài 29', en: 'Chem 12 · L29' },
      thumbType: 'cu_complex',
      title: { vi: 'Sự tạo thành phức chất của Cu²⁺ ([Cu(NH₃)₄]²⁺ xanh lam thẫm & [CuCl₄]²⁻ xanh lục vàng)', en: 'Coordination Complexes of Cu²⁺ (Deep Blue [Cu(NH₃)₄]²⁺ & Green-Yellow [CuCl₄]²⁻)' },
      shortTitle: { vi: 'Phức chất Cu²⁺ (NH₃ & HCl đặc)', en: 'Cu²⁺ Complexes (NH₃/Cl⁻)' },
      summary: { vi: 'Ống (1): Hòa tan Cu(OH)₂ trong NH₃ dư tạo phức xanh lam thẫm [Cu(NH₃)₄(H₂O)₂]²⁺; Ống (2): Thêm HCl đặc vào CuSO₄ đổi từ xanh lam sang xanh lục vàng [CuCl₄]²⁻.', en: 'Tube 1 dissolves Cu(OH)₂ in excess NH₃ to deep royal-blue [Cu(NH₃)₄]²⁺; Tube 2 adds conc. HCl to CuSO₄ shifting blue to emerald yellow-green [CuCl₄]²⁻.' },
      steps: {
        vi: [
          'Ống (1): Trộn CuSO₄ + NaOH tạo kết tủa Cu(OH)₂, rồi nhỏ từ từ dd NH₃ dư → kết tủa tan hoàn toàn tạo dung dịch xanh lam thẫm!',
          'Ống (2): Cho dd CuSO₄ xanh lam rồi nhỏ từ từ dd HCl đặc → dung dịch chuyển ngoạn mục sang màu xanh lục ánh vàng ([CuCl₄]²⁻)!'
        ],
        en: [
          'Tube 1: Form Cu(OH)₂ from CuSO₄ + NaOH, then add excess NH₃ → dissolves into deep royal-blue [Cu(NH₃)₄]²⁺!',
          'Tube 2: Add conc. HCl to blue CuSO₄ → ligand exchange shifts color to emerald yellow-green [CuCl₄]²⁻!'
        ]
      },
      equations: [
        '[Cu(H₂O)₆]²⁺ —OH⁻→ Cu(OH)₂↓ —4NH₃→ [Cu(NH₃)₄(H₂O)₂]²⁺ (xanh lam thẫm)',
        '[Cu(H₂O)₆]²⁺ (xanh lam) + 4Cl⁻ (HCl đặc) ⇌ [CuCl₄]²⁻ (xanh lục vàng) + 6H₂O'
      ],
      phenomena: { vi: ['Ống (1) tạo phức xanh lam thẫm trong suốt; ống (2) chuyển từ xanh lam sang màu xanh lục ánh vàng.'], en: ['Tube 1 forms deep sapphire-blue [Cu(NH₃)₄]²⁺; tube 2 shifts from sky blue to yellow-green [CuCl₄]²⁻.'] },
      conclusion: { vi: 'Phản ứng thay thế phối tử (H₂O bằng NH₃ hoặc Cl⁻) trong phức chất của kim loại chuyển tiếp gây ra sự thay đổi màu sắc đặc trưng.', en: 'Ligand substitution around Cu²⁺ alters d-orbital splitting and visibly shifts complex colors.' },
      safety: { vi: 'HCl đặc bốc khói và NH₃ có mùi khai — đậy kín nút lọ ngay sau khi dùng.', en: 'Recap fuming conc. HCl and aqueous NH₃ promptly.' },
      targetGoals: ['cu_nh3_complex', 'cu_cl_complex'],
      reagents: ['CuSO4', 'NaOH', 'NH3', 'HCl_conc', 'H2O'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [
          { x: 95, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: 'NH₃' }, { tubeLabel: 'ĐC', liquidVol: 36, reagents: { CuSO4: 5 }, liquidRGBA: [34, 152, 232, 0.72] }] },
          { x: 240, y: 465, slots: 2, tubes: [true, false], tubePresets: [{ tubeLabel: 'Cl⁻' }] }
        ],
        bottles: [
          { chemId: 'CuSO4', x: 375, y: 465 },
          { chemId: 'NaOH', x: 445, y: 465 },
          { chemId: 'NH3', x: 515, y: 465 },
          { chemId: 'HCl_conc', x: 585, y: 465 },
          { chemId: 'H2O', x: 655, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 350, y: 245 }, { type: 'dropper', x: 420, y: 245 }]
      }
    }
  ];

  NS.EXP_HOA12 = EXP_HOA12;
})(window);
