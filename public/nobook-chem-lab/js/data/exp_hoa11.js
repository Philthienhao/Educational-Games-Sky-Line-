/* ==========================================================================
   ChemLab Studio 2.5D — Hóa học 11 (Kết nối tri thức với cuộc sống)
   Đầy đủ 31 thí nghiệm SGK (Bài 1, 2, 5, 7, 8, 11, 15, 16, 17, 19, 20, 21, 23, 24)
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});

  const EXP_HOA11 = [
    {
      id: 'h11_b1_no2_equil',
      topic: 'kinetics',
      grade: 'hoa11',
      lesson: 'Bài 1 (tr. 10)',
      badge: { vi: 'Hóa 11 · Bài 1', en: 'Chem 11 · L1' },
      thumbType: 'no2_equil',
      title: { vi: 'Ảnh hưởng nhiệt độ đến cân bằng 2NO₂(g) ⇌ N₂O₄(g)', en: 'Temperature Shift on 2NO₂(g) ⇌ N₂O₄(g) Equilibrium' },
      shortTitle: { vi: 'Cân bằng 2NO₂ ⇌ N₂O₄', en: '2NO₂ ⇌ N₂O₄ Equilibrium' },
      summary: { vi: 'Ngâm 2 ống khí NO₂ nút kín vào chậu nước đá 0°C (nhạt màu rõ rệt) và chậu nước nóng 72°C (đậm nâu đỏ hơn) so với ống đối chứng ở 25°C.', en: 'Immerse sealed NO₂ tubes in 0°C ice bath (paler N₂O₄) and 72°C hot bath (darker reddish-brown NO₂).' },
      steps: {
        vi: [
          'Quan sát 3 ống nghiệm chứa khí NO₂ nút kín có màu nâu đỏ như nhau ở nhiệt độ phòng (25°C).',
          'Kéo ống (2) nhúng vào Chậu nước đá 0°C → màu nâu đỏ nhạt dần rõ rệt (cân bằng chuyển sang N₂O₄ không màu).',
          'Kéo ống (3) nhúng vào Chậu nước nóng 72°C → màu nâu đỏ đậm lên rõ rệt (cân bằng chuyển sang NO₂).'
        ],
        en: [
          'Observe three identical sealed brown NO₂ gas tubes at 25°C.',
          'Immerse tube 2 in the 0°C ice bath → brown color fades markedly (shifts toward colorless N₂O₄).',
          'Immerse tube 3 in the 72°C hot bath → color deepens to dark reddish-brown (shifts toward NO₂).'
        ]
      },
      equations: ['2NO₂ (nâu đỏ) ⇌ N₂O₄ (không màu)   ΔrH°₂₉₈ = −58 kJ < 0'],
      phenomena: { vi: ['Trong nước đá (0°C): khí nhạt màu dần; trong nước nóng (72°C): khí đậm màu nâu đỏ hơn hẳn ống đối chứng.'], en: ['Ice cooling lightens the gas toward N₂O₄; heating darkens it toward reddish-brown NO₂.'] },
      conclusion: { vi: 'Theo nguyên lí Le Chatelier, tăng nhiệt độ làm cân bằng chuyển dịch theo chiều thu nhiệt, giảm nhiệt độ theo chiều tỏa nhiệt.', en: 'By Le Chatelier’s principle, heating favors the endothermic direction and cooling favors the exothermic direction.' },
      safety: { vi: 'NO₂ là khí độc, các ống nghiệm luôn được đậy nút kín tuyệt đối.', en: 'NO₂ is toxic; tubes remain hermetically sealed.' },
      targetGoals: ['no2_cold_shift', 'no2_hot_shift'],
      reagents: [],
      quickTools: ['ice_bath', 'water_bath', 'tube_rack'],
      preset: {
        racks: [{ x: 100, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ gasNO2: true }, { gasNO2: true }] }],
        waterBaths: [
          { x: 295, y: 465, mode: 'ice', temp: 0 },
          { x: 525, y: 465, mode: 'hot', temp: 72 }
        ],
        freeTubes: [{ x: 145, y: 295, gasNO2: true }]
      }
    },

    {
      id: 'h11_b1_ch3coona_temp',
      topic: 'kinetics',
      grade: 'hoa11',
      lesson: 'Bài 1 (tr. 11)',
      badge: { vi: 'Hóa 11 · Bài 1', en: 'Chem 11 · L1' },
      thumbType: 'neutralization_titration',
      title: { vi: 'Ảnh hưởng nhiệt độ đến cân bằng thủy phân CH₃COONa', en: 'Temperature Effect on CH₃COONa Hydrolysis Equilibrium' },
      shortTitle: { vi: 'Cân bằng CH₃COONa (Nhiệt độ)', en: 'CH₃COONa Temp Shift' },
      summary: { vi: 'Ngâm ống dd CH₃COONa + Phenolphthalein vào nước nóng 72°C (màu hồng đậm lên) và nước đá 0°C (màu hồng nhạt đi).', en: 'Hot water deepens pink phenolphthalein in CH₃COONa (endothermic hydrolysis), while ice water fades it.' },
      steps: {
        vi: [
          'Nhỏ dd CH₃COONa và 1 giọt Phenolphthalein vào 2 ống nghiệm (dung dịch hồng nhạt ở 25°C).',
          'Nhúng ống (1) vào Chậu nước đá 0°C → màu hồng nhạt dần.',
          'Nhúng ống (2) vào Chậu nước nóng 72°C → màu hồng đậm lên rõ rệt do phản ứng thủy phân thu nhiệt (ΔH > 0).'
        ],
        en: [
          'Add CH₃COONa + phenolphthalein to two tubes (faint pink at 25°C).',
          'Cool tube 1 in the 0°C ice bath → pink fades.',
          'Warm tube 2 in the 72°C hot bath → pink noticeably deepens.'
        ]
      },
      equations: ['CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻   (ΔrH > 0, thu nhiệt)'],
      phenomena: { vi: ['Khi đun nóng, cân bằng chuyển dịch theo chiều thuận tạo thêm OH⁻ làm màu hồng đậm lên; làm lạnh màu nhạt đi.'], en: ['Heating shifts hydrolysis right to produce more OH⁻ (deeper pink); cooling shifts left (paler).'] },
      conclusion: { vi: 'Phản ứng thủy phân ion CH₃COO⁻ là quá trình thu nhiệt nên thuận lợi hơn ở nhiệt độ cao.', en: 'Acetate hydrolysis is endothermic and shifts forward at higher temperature.' },
      safety: { vi: 'Thao tác nhẹ nhàng khi nhúng ống vào chậu nước đá và nước nóng.', en: 'Lower tubes gently into each bath.' },
      targetGoals: ['ch3coona_equil_temp'],
      reagents: ['CH3COONa_aq', 'Phenolphthalein'],
      quickTools: ['ice_bath', 'water_bath', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: '0°C' }, { tubeLabel: '72°C' }] }],
        freeTubes: [{ x: 145, y: 295, tubeLabel: '25°C' }],
        waterBaths: [{ x: 270, y: 465, mode: 'ice', temp: 0 }, { x: 475, y: 465, mode: 'hot', temp: 72 }],
        bottles: [{ chemId: 'CH3COONa_aq', x: 615, y: 465 }, { chemId: 'Phenolphthalein', x: 615, y: 345 }],
        tools: [{ type: 'dropper', x: 375, y: 245 }]
      }
    },

    {
      id: 'h11_b1_ch3coona_conc',
      topic: 'kinetics',
      grade: 'hoa11',
      lesson: 'Bài 1 (tr. 12)',
      badge: { vi: 'Hóa 11 · Bài 1', en: 'Chem 11 · L1' },
      thumbType: 'neutralization_titration',
      title: { vi: 'Ảnh hưởng nồng độ đến cân bằng thủy phân CH₃COONa', en: 'Concentration Effect on CH₃COONa Hydrolysis Equilibrium' },
      shortTitle: { vi: 'Cân bằng CH₃COONa (Nồng độ)', en: 'CH₃COONa Conc Shift' },
      summary: { vi: 'Thêm tinh thể CH₃COONa vào ống (2) làm màu hồng đậm lên; nhỏ dd CH₃COOH vào ống (3) làm màu hồng nhạt rồi mất màu.', en: 'Adding CH₃COONa crystals deepens pink; adding CH₃COOH shifts equilibrium left and fades pink.' },
      steps: {
        vi: [
          'Nhỏ dd CH₃COONa + Phenolphthalein vào 2 ống nghiệm trên giá (màu hồng nhạt).',
          'Ống (1): Dùng thìa thêm tinh thể CH₃COONa rắn → màu hồng đậm lên rõ rệt.',
          'Ống (2): Nhỏ thêm vài giọt dd CH₃COOH → cân bằng chuyển nghịch làm màu hồng mất hẳn.'
        ],
        en: [
          'Prepare two tubes with CH₃COONa solution + phenolphthalein (pale pink).',
          'Add solid CH₃COONa crystals to tube 1 → deepens pink.',
          'Add CH₃COOH drops to tube 2 → shifts left and fades pink completely.'
        ]
      },
      equations: ['CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻'],
      phenomena: { vi: ['Thêm CH₃COONa làm tăng nồng độ CH₃COO⁻ → màu hồng đậm hơn; thêm CH₃COOH làm giảm [OH⁻] → mất màu hồng.'], en: ['Extra CH₃COONa intensifies pink; extra CH₃COOH drives equilibrium backward, bleaching pink.'] },
      conclusion: { vi: 'Tăng nồng độ chất tham gia làm cân bằng chuyển dịch theo chiều thuận và ngược lại.', en: 'Adding reactants shifts equilibrium forward; adding products shifts it backward.' },
      safety: { vi: 'Đậy nắp lọ hóa chất sau khi thao tác.', en: 'Recap bottles after use.' },
      targetGoals: ['ch3coona_equil_conc'],
      reagents: ['CH3COONa_aq', 'CH3COONa_s', 'CH3COOH', 'Phenolphthalein'],
      quickTools: ['test_tube', 'tube_rack', 'dropper', 'spatula', 'stir_rod'],
      preset: {
        racks: [
          { x: 95, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: 'ĐC' }, { tubeLabel: '+Muối' }] },
          { x: 240, y: 465, slots: 2, tubes: [true, false], tubePresets: [{ tubeLabel: '+Acid' }] }
        ],
        bottles: [
          { chemId: 'CH3COONa_aq', x: 380, y: 465 },
          { chemId: 'CH3COONa_s', x: 455, y: 465 },
          { chemId: 'CH3COOH', x: 530, y: 465 },
          { chemId: 'Phenolphthalein', x: 605, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 340, y: 245 }, { type: 'spatula', x: 405, y: 245 }, { type: 'stir_rod', x: 470, y: 245 }]
      }
    },

    {
      id: 'h11_b2_natural_ind',
      topic: 'acid_base',
      grade: 'hoa11',
      lesson: 'Bài 2 (tr. 23)',
      badge: { vi: 'Hóa 11 · Bài 2', en: 'Chem 11 · L2' },
      thumbType: 'acid_base_indicators',
      title: { vi: 'Chất chỉ thị màu tự nhiên từ Hoa đậu biếc / Bắp cải tím', en: 'Natural Acid–Base Indicator from Butterfly Pea / Red Cabbage' },
      shortTitle: { vi: 'Chỉ thị Hoa đậu biếc / Bắp cải tím', en: 'Natural pH Indicator' },
      summary: { vi: 'Nhỏ nước chiết hoa đậu biếc / bắp cải tím vào giấm ăn (hồng tím), nước lọc (xanh lam) và nước rửa bát / baking soda (xanh lục ngọc).', en: 'Add natural anthocyanin indicator to vinegar (magenta-pink), water (blue), and alkaline soap/baking soda (emerald-green).' },
      steps: {
        vi: [
          'Nhỏ lần lượt Giấm ăn (CH₃COOH), Nước lọc (TapWater) và Nước rửa bát (DishSoap) vào 3 ống nghiệm.',
          'Dùng ống hút nhỏ dung dịch chỉ thị Hoa đậu biếc vào cả 3 ống nghiệm.',
          'Quan sát bảng màu tự nhiên tuyệt đẹp: hồng tím (acid) — xanh lam (trung tính) — xanh lục ngọc (base).'
        ],
        en: [
          'Dispense vinegar, tap water, and dish soap into 3 tubes.',
          'Add butterfly pea / red cabbage extract to all 3 tubes.',
          'Observe magenta-pink (acid), blue (neutral), and teal-green (alkaline).'
        ]
      },
      equations: ['Anthocyanin (tự nhiên): pH < 7 → Hồng tím | pH ≈ 7 → Xanh lam | pH > 8 → Xanh lục'],
      phenomena: { vi: ['Cùng một dịch chiết hoa đậu biếc cho 3 màu khác biệt rõ rệt trong môi trường acid, trung tính và base.'], en: ['The natural anthocyanin extract shifts smoothly from pink-purple to blue to teal-green across pH.'] },
      conclusion: { vi: 'Sắc tố anthocyanin trong hoa đậu biếc / bắp cải tím hoạt động như chất chỉ thị pH tự nhiên an toàn.', en: 'Natural plant anthocyanins serve as eco-friendly pH indicators.' },
      safety: { vi: 'Đo pH bổ sung bằng bút đo pH để đối chiếu thang màu.', en: 'Use the pH meter to match colors to exact pH.' },
      targetGoals: ['natural_ind_color'],
      reagents: ['RedCabbage', 'LemonJuice', 'CH3COOH', 'TapWater', 'BakingSoda_aq', 'DishSoap'],
      quickTools: ['test_tube', 'tube_rack', 'dropper', 'ph_meter'],
      preset: {
        racks: [
          { x: 95, y: 465, slots: 2, tubes: [true, true] },
          { x: 240, y: 465, slots: 2, tubes: [true, true] }
        ],
        instruments: [{ type: 'ph_meter', x: 170, y: 245 }],
        bottles: [
          { chemId: 'RedCabbage', x: 375, y: 465 },
          { chemId: 'LemonJuice', x: 445, y: 465 },
          { chemId: 'CH3COOH', x: 515, y: 465 },
          { chemId: 'TapWater', x: 585, y: 465 },
          { chemId: 'BakingSoda_aq', x: 445, y: 345 },
          { chemId: 'DishSoap', x: 525, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 345, y: 245 }]
      }
    },

    {
      id: 'h11_b2_titration',
      topic: 'acid_base',
      grade: 'hoa11',
      lesson: 'Bài 2 (tr. 25)',
      badge: { vi: 'Hóa 11 · Bài 2', en: 'Chem 11 · L2' },
      thumbType: 'neutralization_titration',
      title: { vi: 'Thực hành chuẩn độ Acid – Base (HCl 0,1 M bằng NaOH ~0,1 M)', en: 'Acid–Base Titration (Standardizing NaOH Against 0.1 M HCl)' },
      shortTitle: { vi: 'Chuẩn độ Acid – Base', en: 'Acid–Base Titration' },
      summary: { vi: 'Dùng Burette 25 mL chứa NaOH 0,1 M chuẩn độ 10,0 mL dung dịch HCl 0,1 M (có 2 giọt Phenolphthalein) trong Bình tam giác 100 mL đặt trên giấy trắng đến màu hồng nhạt bền.', en: 'Use a 25 mL Burette filled with 0.1 M NaOH to titrate 10.0 mL of 0.1 M HCl (+ phenolphthalein) in a 100 mL Erlenmeyer flask on white paper until a faint persistent pink endpoint.' },
      steps: {
        vi: [
          'Dùng Pipette bầu 10 mL hút chính xác 10,0 mL dd HCl 0,1 M cho vào Bình tam giác 100 mL đặt trên tờ giấy trắng; nhỏ thêm 2 giọt Phenolphthalein bằng ống hút.',
          'Nhấn vào khóa Burette 25 mL (chuyển chế độ Dòng → Nhỏ giọt) để nhỏ từ từ dd NaOH 0,1 M xuống bình tam giác; quan sát kính lúp đọc mực lõm (meniscus) đến 0,01 mL!',
          'Dừng khóa ngay khi xuất hiện màu hồng nhạt bền ~10 giây (điểm tương đương ~10,0 mL), nhấn "Ghi" để lưu thể tích V₁, V₂, V₃ và nhấn "Nạp 0.00" để lặp thí nghiệm.'
        ],
        en: [
          'Use the 10 mL volumetric pipette to transfer 10.0 mL of 0.1 M HCl into the 100 mL Erlenmeyer flask on white paper; add 2 drops of phenolphthalein.',
          'Click the 25 mL burette stopcock (Closed → Drop → Stream) to dispense 0.1 M NaOH while reading the concave meniscus in the loupe to 0.01 mL!',
          'Close the stopcock at the first persistent pale-pink endpoint (~10.0 mL), click "Record" to log V₁, V₂, V₃, and click "Refill 0.00" to repeat.'
        ]
      },
      equations: ['HCl + NaOH → NaCl + H₂O', 'C(NaOH) · V(NaOH) = C(HCl) · V(HCl)'],
      phenomena: { vi: ['Trước điểm tương đương mỗi giọt NaOH tạo quầng hồng cục bộ rồi tan ngay; tại điểm tương đương (~10,0 mL) toàn bình chuyển hồng phấn nhạt bền!'], en: ['Before equivalence each NaOH drop flashes pink then fades; at equivalence (~10.0 mL) the entire flask turns faint persistent pink!'] },
      conclusion: { vi: 'Chuẩn độ bằng Burette 25 mL và Pipette 10 mL (lặp 3 lần lấy giá trị trung bình) xác định chính xác nồng độ dung dịch acid/base.', en: 'Burette/pipette titration across 3 trials accurately determines unknown acid/base concentrations.' },
      safety: { vi: 'Đọc vạch burette ở đáy mặt khum lõm ngang tầm mắt; khóa chậm sang nhỏ giọt khi gần điểm tương đương.', en: 'Read the bottom of the concave meniscus at eye level and switch to dropwise near equivalence.' },
      targetGoals: ['titration_endpoint'],
      reagents: ['HCl_01', 'NaOH_01', 'Phenolphthalein'],
      quickTools: ['burette', 'pipette', 'erlenmeyer', 'dropper', 'wash_bottle'],
      preset: {
        burettes: [{ x: 220, y: 465, titrant: 'NaOH_01', trueEquivMl: 10.0 }],
        beakers: [{ x: 238, y: 451, kind: 'erlenmeyer', maxMl: 100, hasWhitePaper: true, titrationMode: 'acid_base', label: 'HCl 0,1 M' }],
        accessories: [{ type: 'wash_bottle', x: 635, y: 465 }],
        bottles: [
          { chemId: 'HCl_01', x: 405, y: 465 },
          { chemId: 'Phenolphthalein', x: 480, y: 465 },
          { chemId: 'NaOH_01', x: 555, y: 465 }
        ],
        tools: [{ type: 'pipette', x: 370, y: 245 }, { type: 'dropper', x: 445, y: 245 }]
      }
    },

    {
      id: 'h11_b5_nh4_test',
      topic: 'acid_base',
      grade: 'hoa11',
      lesson: 'Bài 5 (tr. 36)',
      badge: { vi: 'Hóa 11 · Bài 5', en: 'Chem 11 · L5' },
      thumbType: 'acid_base_indicators',
      title: { vi: 'Nhận biết ion Ammonium (NH₄⁺) trong phân đạm (NH₄Cl vs KNO₃ + NaOH)', en: 'Identify Ammonium Ion (NH₄⁺) in Fertilizer (NH₄Cl vs KNO₃ + NaOH)' },
      shortTitle: { vi: 'Nhận biết ion NH₄⁺ (Phân đạm)', en: 'Ammonium Ion Test' },
      summary: { vi: 'Đun nhẹ NH₄Cl và KNO₃ với dung dịch NaOH 20%: chỉ ống NH₄Cl giải phóng khí NH₃ mùi khai làm xanh giấy quỳ tím / giấy pH ẩm đặt ở miệng ống.', en: 'Warm NH₄Cl vs KNO₃ with NaOH: only NH₄Cl releases alkaline NH₃ gas turning moist litmus/pH paper blue.' },
      steps: {
        vi: [
          'Cho phân đạm KNO₃ vào ống (1) và NH₄Cl vào ống (2); thêm NaOH vào cả hai ống rồi đặt vào Chậu nước nóng 72°C.',
          'Kéo 1 mẩu giấy quỳ tím, nhỏ 1 giọt nước cất H₂O làm ẨM giấy (lưu ý: khí NH₃ khô KHÔNG làm đổi màu giấy quỳ khô!).',
          'Dùng panh đưa mẩu giấy quỳ ẨM lại gần miệng ống (2) → giấy chuyển ngay sang màu xanh lam, còn ống (1) KNO₃ không đổi màu!'
        ],
        en: [
          'Place KNO₃ in tube 1 and NH₄Cl in tube 2; add NaOH to both and warm in the 72°C water bath.',
          'Pull a litmus strip and moisten it with 1 drop of H₂O (dry NH₃ does NOT turn dry litmus blue!).',
          'Hold the moist strip near tube 2 mouth → turns blue immediately, while tube 1 (KNO₃) stays unchanged!'
        ]
      },
      equations: ['NH₄Cl + NaOH —t°→ NaCl + NH₃↑ (mùi khai, làm xanh quỳ ẩm) + H₂O', 'KNO₃ + NaOH → Không phản ứng'],
      phenomena: { vi: ['Ống chứa NH₄Cl thoát khí NH₃ làm giấy quỳ ẨM ở miệng ống chuyển màu xanh; giấy khô hoặc ống KNO₃ không đổi màu.'], en: ['NH₄Cl evolves NH₃ turning moist litmus blue at the tube mouth; dry paper and KNO₃ stay unchanged.'] },
      conclusion: { vi: 'Dung dịch kiềm (NaOH) đun nóng kèm giấy chỉ thị ẩm là thuốc thử đặc trưng nhận biết muối ammonium (NH₄⁺).', en: 'Warming with aqueous alkali and testing evolved NH₃ with moist litmus identifies NH₄⁺.' },
      safety: { vi: 'Khí NH₃ có mùi khai sốc, không ghé mũi trực tiếp vào miệng ống.', en: 'Avoid inhaling pungent NH₃ fumes directly.' },
      targetGoals: ['nh4_test'],
      reagents: ['NH4Cl_s', 'KNO3_s', 'NaOH', 'H2O', 'LitmusBook'],
      quickTools: ['water_bath', 'test_tube', 'tube_rack', 'spatula', 'dropper', 'forceps'],
      preset: {
        racks: [{ x: 100, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 270, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'KNO3_s', x: 430, y: 465 },
          { chemId: 'NH4Cl_s', x: 500, y: 465 },
          { chemId: 'NaOH', x: 570, y: 465 },
          { chemId: 'H2O', x: 640, y: 465 },
          { chemId: 'LitmusBook', x: 500, y: 345 }
        ],
        tools: [{ type: 'spatula', x: 335, y: 245 }, { type: 'dropper', x: 400, y: 245 }, { type: 'forceps', x: 465, y: 245 }]
      }
    },

    {
      id: 'h11_b7_s_fe',
      topic: 'gas',
      grade: 'hoa11',
      lesson: 'Bài 7 (tr. 44)',
      badge: { vi: 'Hóa 11 · Bài 7', en: 'Chem 11 · L7' },
      thumbType: 'fe_s_magnet',
      title: { vi: 'Sulfur (S) tác dụng với Sắt (Fe) khi đun nóng', en: 'Exothermic Reaction of Sulfur with Iron on Heating' },
      shortTitle: { vi: 'Sulfur (S) + Sắt (Fe)', en: 'Sulfur + Iron (FeS)' },
      summary: { vi: 'Đun nóng hỗn hợp bột lưu huỳnh (S) và bột sắt (Fe) → phản ứng tỏa nhiệt mạnh, hỗn hợp nóng sáng rực và chuyển thành khối rắn đen FeS.', en: 'Heat powdered Fe and S together until an exothermic red glow forms black iron(II) sulfide (FeS).' },
      steps: {
        vi: [
          'Châm lửa đèn cồn bằng que diêm.',
          'Đưa đèn cồn vào dưới đáy ống nghiệm chứa hỗn hợp bột Fe + S đang kẹp trên giá sắt.',
          'Quan sát phản ứng tỏa nhiệt phát sáng đỏ và chuyển thành chất rắn đen FeS (thử lại bằng nam châm sẽ không còn từ tính).'
        ],
        en: [
          'Light the spirit lamp.',
          'Heat the clamped test tube containing Fe + S powder.',
          'Watch the exothermic red glow produce black non-magnetic FeS.'
        ]
      },
      equations: ['Fe + S —t°→ FeS (rắn màu đen xám, tỏa nhiệt)'],
      phenomena: { vi: ['Hỗn hợp cháy đỏ rực lan khắp khối bột, tạo thành chất rắn đen xám FeS.'], en: ['A bright incandescent glow sweeps through the powder yielding black FeS.'] },
      conclusion: { vi: 'Sulfur thể hiện tính oxi hóa khi tác dụng với kim loại ở nhiệt độ cao.', en: 'Sulfur acts as an oxidizing agent when heated with metals.' },
      safety: { vi: 'Cố định chắc chắn ống nghiệm bằng giá sắt khi đun mạnh.', en: 'Clamp securely on the iron stand during strong heating.' },
      targetGoals: ['fe_s_reaction'],
      reagents: ['Fe', 'S'],
      quickTools: ['iron_stand', 'spirit_lamp', 'matchbox', 'magnet', 'spatula'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, false], tubePresets: [{ solids: ['Fe', 'S'], feMixed: true, tubeLabel: 'Chưa đun' }] }],
        ironStands: [{ x: 215, y: 465, clampY: 295, hasTube: true, tubeSolids: ['Fe', 'S'] }],
        spiritLamps: [{ x: 367, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 465, y: 465 }],
        instruments: [{ type: 'magnet', x: 465, y: 260 }],
        bottles: [{ chemId: 'Fe', x: 555, y: 465 }, { chemId: 'S', x: 630, y: 465 }]
      }
    },

    {
      id: 'h11_b7_s_o2',
      topic: 'gas',
      grade: 'hoa11',
      lesson: 'Bài 7 (tr. 45)',
      badge: { vi: 'Hóa 11 · Bài 7', en: 'Chem 11 · L7' },
      thumbType: 'fe_o2_combustion',
      title: { vi: 'Sulfur (S) cháy trong khí Oxygen (O₂) với ngọn lửa xanh lam rực rỡ', en: 'Sulfur Burning in Pure Oxygen Gas (Brilliant Blue Flame)' },
      shortTitle: { vi: 'Sulfur (S) cháy trong O₂', en: 'Sulfur Burning in O₂' },
      summary: { vi: 'Đốt nóng bột lưu huỳnh trên đèn cồn rồi đưa nhanh vào bình khí O₂ → lưu huỳnh cháy mãnh liệt với ngọn lửa màu xanh tím rực rỡ tạo khí SO₂.', en: 'Ignite sulfur over a spirit lamp and lower into pure O₂ to observe a vivid luminous blue-violet flame forming SO₂.' },
      steps: {
        vi: [
          'Châm lửa đèn cồn; đưa đầu muôi đốt có bột S vào ngọn lửa cho nóng cháy.',
          'Mở nắp bình khí O₂ và đưa nhanh muôi đốt vào trong bình.',
          'Quan sát lưu huỳnh bùng cháy mãnh liệt với ngọn lửa màu xanh lam sáng rực tạo khí SO₂.'
        ],
        en: [
          'Light the spirit lamp and ignite sulfur on the combustion wire/spoon.',
          'Uncover the O₂ jar and lower the burning sulfur inside.',
          'Observe the brilliant blue-violet flame producing SO₂ gas.'
        ]
      },
      equations: ['S + O₂ —t°→ SO₂↑ (ngọn lửa xanh lam rực rỡ)'],
      phenomena: { vi: ['Trong không khí S cháy lửa xanh mờ; đưa vào bình O₂ tinh khiết bùng sáng với ngọn lửa xanh lam rực rỡ.'], en: ['Sulfur bursts into an intensely bright blue-violet flame in pure oxygen.'] },
      conclusion: { vi: 'Sulfur thể hiện tính khử khi tác dụng với chất oxi hóa mạnh như O₂ tạo SO₂.', en: 'Sulfur acts as a reducing agent when oxidized by O₂ to SO₂.' },
      safety: { vi: 'Khí SO₂ mùi hắc và độc; đậy kín nắp bình ngay sau khi quan sát.', en: 'SO₂ is pungent and toxic; replace the jar lid promptly.' },
      targetGoals: ['s_o2_burn'],
      reagents: ['S'],
      quickTools: ['o2_jar', 'combustion_spoon', 'spirit_lamp', 'matchbox'],
      preset: {
        spiritLamps: [{ x: 185, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 90, y: 465 }],
        gasJars: [{ x: 465, y: 465, gasType: 'O2', hasWaterCushion: true, hasLitmusWater: true }],
        combustionSpoons: [{ x: 325, y: 290, metal: 'S' }],
        bottles: [{ chemId: 'S', x: 610, y: 465 }]
      }
    },

    {
      id: 'h11_b8_cu_h2so4conc',
      topic: 'acid_base',
      grade: 'hoa11',
      lesson: 'Bài 8 (tr. 51)',
      badge: { vi: 'Hóa 11 · Bài 8', en: 'Chem 11 · L8' },
      thumbType: 'oxide_acid_heating',
      title: { vi: 'Đồng (Cu) tác dụng với dung dịch H₂SO₄ đặc, nóng', en: 'Copper Reacting with Hot Concentrated Sulfuric Acid' },
      shortTitle: { vi: 'Cu + H₂SO₄ đặc, nóng', en: 'Cu + Hot Conc. H₂SO₄' },
      summary: { vi: 'Đun nóng lá đồng trong H₂SO₄ đặc 70% → đồng tan dần, sủi bọt khí SO₂ mùi hắc và dung dịch chuyển sang màu xanh lam CuSO₄.', en: 'Heat copper in concentrated H₂SO₄ → copper dissolves evolving SO₂ gas and turning the solution sky blue.' },
      steps: {
        vi: [
          'Cho mảnh đồng Cu vào ống nghiệm và nhỏ dd H₂SO₄ đặc (70%) vào.',
          'Đặt ống vào Chậu nước nóng 72°C hoặc dùng kẹp gỗ hơ đều rồi đun nóng trên đèn cồn.',
          'Quan sát đồng tan dần, khí SO₂ sủi bọt và dung dịch chuyển dần sang màu xanh lam đặc trưng của CuSO₄.'
        ],
        en: [
          'Add copper and concentrated H₂SO₄ into a test tube.',
          'Heat gently in the water bath or over the spirit lamp (preheat evenly!).',
          'Watch copper dissolve with SO₂ gas bubbles as the solution turns sky-blue CuSO₄.'
        ]
      },
      equations: ['Cu + 2H₂SO₄ (đặc, nóng) → CuSO₄ (xanh lam) + SO₂↑ + 2H₂O'],
      phenomena: { vi: ['Ở nhiệt độ cao, Cu tan dần giải phóng khí SO₂ không màu và dung dịch chuyển sang màu xanh lam.'], en: ['When heated, Cu dissolves releasing colorless SO₂ gas and producing a blue CuSO₄ solution.'] },
      conclusion: { vi: 'Khác với H₂SO₄ loãng, H₂SO₄ đặc nóng có tính oxi hóa rất mạnh, oxi hóa được cả kim loại đứng sau H như Cu.', en: 'Hot concentrated H₂SO₄ is a strong oxidizer capable of dissolving copper.' },
      safety: { vi: 'H₂SO₄ đặc rất ăn mòn và khí SO₂ độc — thao tác cực kỳ cẩn thận.', en: 'Concentrated H₂SO₄ is highly corrosive and SO₂ is toxic.' },
      targetGoals: ['cu_h2so4_conc'],
      reagents: ['Cu', 'H2SO4_conc'],
      quickTools: ['test_tube', 'tube_rack', 'water_bath', 'wooden_clamp', 'spirit_lamp', 'matchbox', 'dropper', 'spatula'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true], tubePresets: [{}, {}] }],
        waterBaths: [{ x: 255, y: 465, mode: 'hot', temp: 72 }],
        spiritLamps: [{ x: 395, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 480, y: 465 }],
        bottles: [{ chemId: 'Cu', x: 560, y: 465 }, { chemId: 'H2SO4_conc', x: 635, y: 465 }],
        tools: [{ type: 'spatula', x: 365, y: 245 }, { type: 'dropper', x: 435, y: 245 }, { type: 'wooden_clamp', x: 520, y: 245 }]
      }
    },

    {
      id: 'h11_b8_sugar_h2so4',
      topic: 'acid_base',
      grade: 'hoa11',
      lesson: 'Bài 8 (tr. 51)',
      badge: { vi: 'Hóa 11 · Bài 8', en: 'Chem 11 · L8' },
      thumbType: 'carbon_snake',
      title: { vi: 'Tính háo nước của H₂SO₄ đặc: Than hóa đường mía (C₁₂H₂₂O₁₁)', en: 'Dehydration of Cane Sugar by Concentrated H₂SO₄ (Carbon Column)' },
      shortTitle: { vi: 'H₂SO₄ đặc + Đường mía', en: 'Conc. H₂SO₄ + Sucrose' },
      summary: { vi: 'Nhỏ H₂SO₄ đặc lên đường mía trắng → đường chuyển vàng, nâu rồi hóa đen xốp trào cột than carbon cao kèm khí CO₂, SO₂ nóng.', en: 'Drop concentrated H₂SO₄ onto white cane sugar → dehydrates exothermically into a rising porous black carbon column.' },
      steps: {
        vi: [
          'Dùng thìa thủy tinh xúc đường mía (C₁₂H₂₂O₁₁) cho vào ống nghiệm.',
          'Nhỏ dung dịch H₂SO₄ đặc trực tiếp lên lớp đường mía.',
          'Quan sát đường chuyển vàng → đen và khối than đen xốp trương phồng dâng cao mạnh mẽ!'
        ],
        en: [
          'Add white cane sugar (sucrose) into a test tube.',
          'Dispense concentrated H₂SO₄ onto the sugar.',
          'Watch the sugar turn brown then black as a porous carbon column swells upward!'
        ]
      },
      equations: ['C₁₂H₂₂O₁₁ —H₂SO₄ đặc→ 12C (than đen) + 11H₂O', 'C + 2H₂SO₄ (đặc) → CO₂↑ + 2SO₂↑ + 2H₂O (đẩy khối than trào lên)'],
      phenomena: { vi: ['Đường trắng hóa đen thành than, tỏa nhiều nhiệt, sủi bọt khí đẩy cột than đen xốp trào dâng lên cao.'], en: ['White sugar chars jet-black and expands dramatically into a rising porous carbon column with hot gas bubbles.'] },
      conclusion: { vi: 'H₂SO₄ đặc có tính háo nước cực mạnh, chiếm nước của hợp chất carbohydrate và oxi hóa một phần than tạo khí đẩy trào.', en: 'Concentrated H₂SO₄ strongly dehydrates carbohydrates to carbon and oxidizes part of it to gases.' },
      safety: { vi: 'Phản ứng tỏa nhiệt rất mạnh và sinh SO₂ — không chạm vào khối than đang nóng.', en: 'Strongly exothermic; avoid contact with hot acid-soaked carbon.' },
      targetGoals: ['sugar_carbon'],
      reagents: ['Sucrose_s', 'H2SO4_conc'],
      quickTools: ['beaker', 'test_tube', 'tube_rack', 'spatula', 'dropper', 'stir_rod'],
      preset: {
        beakers: [{ x: 165, y: 465, maxMl: 100, hasTray: true, label: 'Đường + H₂SO₄' }],
        racks: [{ x: 300, y: 465, slots: 2, tubes: [true, false] }],
        bottles: [{ chemId: 'Sucrose_s', x: 445, y: 465 }, { chemId: 'H2SO4_conc', x: 550, y: 465 }],
        tools: [{ type: 'spatula', x: 360, y: 245 }, { type: 'dropper', x: 430, y: 245 }, { type: 'stir_rod', x: 500, y: 245 }]
      }
    },

    {
      id: 'h11_b8_so4_test',
      topic: 'acid_base',
      grade: 'hoa11',
      lesson: 'Bài 8 (tr. 53)',
      badge: { vi: 'Hóa 11 · Bài 8', en: 'Chem 11 · L8' },
      thumbType: 'salt_double_displacement',
      title: { vi: 'Nhận biết ion Sulfate (SO₄²⁻) bằng dung dịch BaCl₂', en: 'Identify Sulfate Ion (SO₄²⁻) Using Aqueous BaCl₂' },
      shortTitle: { vi: 'Nhận biết SO₄²⁻ bằng Ba²⁺', en: 'Sulfate Test (BaSO₄↓)' },
      summary: { vi: 'Nhỏ vài giọt dung dịch BaCl₂ vào dung dịch Na₂SO₄ → xuất hiện ngay kết tủa trắng mịn BaSO₄ không tan trong acid.', en: 'Add BaCl₂ to Na₂SO₄ solution to form an instant acid-insoluble white BaSO₄ precipitate.' },
      steps: {
        vi: [
          'Nhỏ dd Na₂SO₄ vào ống nghiệm trên giá đỡ.',
          'Nhỏ vài giọt dd BaCl₂ vào ống nghiệm → xuất hiện ngay kết tủa trắng mịn BaSO₄.',
          'Thử nhỏ thêm dd HCl loãng để kiểm chứng BaSO₄ không bị hòa tan.'
        ],
        en: [
          'Dispense Na₂SO₄ solution into a test tube.',
          'Add a few drops of BaCl₂ → immediate white BaSO₄ precipitate.',
          'Optionally add dilute HCl to confirm BaSO₄ remains insoluble.'
        ]
      },
      equations: ['Ba²⁺ + SO₄²⁻ → BaSO₄↓ (trắng mịn, không tan trong acid)'],
      phenomena: { vi: ['Dung dịch hóa trắng đục ngay lập tức, tạo kết tủa trắng mịn BaSO₄ lắng xuống đáy.'], en: ['Instant pure white BaSO₄ precipitate clouds the solution and settles.'] },
      conclusion: { vi: 'Dung dịch chứa ion Ba²⁺ (BaCl₂, Ba(OH)₂) là thuốc thử đặc trưng nhận biết ion SO₄²⁻.', en: 'Aqueous Ba²⁺ is the standard reagent to detect SO₄²⁻ ions.' },
      safety: { vi: 'Đóng nắp lọ BaCl₂ ngay sau khi sử dụng.', en: 'Recap BaCl₂ after use.' },
      targetGoals: ['ppt_baso4'],
      reagents: ['Na2SO4', 'Na2CO3_aq', 'BaCl2', 'HCl'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 155, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ darkBackdrop: true, tubeLabel: 'SO₄²⁻' }, { darkBackdrop: true, tubeLabel: 'CO₃²⁻' }] }],
        bottles: [{ chemId: 'Na2SO4', x: 375, y: 465 }, { chemId: 'Na2CO3_aq', x: 455, y: 465 }, { chemId: 'BaCl2', x: 535, y: 465 }, { chemId: 'HCl', x: 615, y: 465 }],
        tools: [{ type: 'dropper', x: 360, y: 245 }, { type: 'dropper', x: 430, y: 245 }]
      }
    },

    {
      id: 'h11_b11_distillation',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 11 (tr. 64)',
      badge: { vi: 'Hóa 11 · Bài 11', en: 'Chem 11 · L11' },
      thumbType: 'ethanol_distill',
      embeddedUrl: 'embedded/ethanol-distillation/index.html?v=20261222a',
      title: { vi: 'Chưng cất Ethanol từ hỗn hợp Ethanol – Nước (Ống sinh hàn thẳng Liebig 2.5D)', en: 'Distillation of Ethanol from Ethanol–Water Mixture (Straight Liebig Condenser 2.5D)' },
      shortTitle: { vi: 'Chưng cất Ethanol 2.5D', en: 'Ethanol Distillation 2.5D' },
      summary: { vi: 'Hệ thống chưng cất thường chuẩn Hình 11.2 SGK Hóa 11 KNTT: bình cầu có nhánh (60 mL + Đá bọt), bầu nhiệt kế đặt ngang nhánh bên, ống sinh hàn thẳng Liebig nước chảy ngược chiều, bình tam giác hứng dịch cất (mL).', en: 'Full 2.5D simple distillation per KNTT Fig. 11.2: 60 mL round-bottom flask + boiling chips, sidearm thermometer bulb, straight Liebig condenser with counter-current cooling water, and mL distillate tracking.' },
      steps: {
        vi: [
          'Nhỏ hỗn hợp Ethanol và Nước vào ống nghiệm kẹp trên giá sắt.',
          'Châm lửa đèn cồn đặt dưới đáy ống để đun nóng từ từ đến ~78°C.',
          'Quan sát ethanol sôi và bay hơi mạnh trước nước ở 78,3°C để tách biệt khỏi hỗn hợp.'
        ],
        en: [
          'Add ethanol and water to the clamped tube on the iron stand.',
          'Heat gently with the spirit lamp up to ~78°C.',
          'Observe ethanol vaporizing preferentially at 78.3°C before water boils.'
        ]
      },
      equations: ['t_sôi(C₂H₅OH) = 78,3°C < t_sôi(H₂O) = 100°C → Phương pháp chưng cất thường'],
      phenomena: { vi: ['Khi đạt ~78°C, ethanol bắt đầu sôi tạo hơi bốc lên mạnh trong khi nước chưa sôi.'], en: ['At ~78°C, ethanol vigorously vaporizes separating from higher-boiling water.'] },
      conclusion: { vi: 'Phương pháp chưng cất dùng để tách các chất lỏng có nhiệt độ sôi khác nhau rõ rệt.', en: 'Simple distillation separates miscible liquids with distinct boiling points.' },
      safety: { vi: 'Hơi cồn dễ cháy, giữ ngọn lửa đèn cồn gọn và kiểm soát nhiệt độ.', en: 'Ethanol vapor is flammable; heat steadily and carefully.' },
      targetGoals: ['ethanol_distill'],
      reagents: ['Ethanol', 'H2O'],
      quickTools: ['iron_stand', 'spirit_lamp', 'matchbox', 'dropper'],
      preset: {
        ironStands: [{ x: 180, y: 465, clampY: 295, hasTube: true }],
        spiritLamps: [{ x: 332, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 440, y: 465 }],
        bottles: [{ chemId: 'Ethanol', x: 545, y: 465 }, { chemId: 'H2O', x: 625, y: 465 }],
        tools: [{ type: 'dropper', x: 465, y: 245 }]
      }
    },

    {
      id: 'h11_b11_extraction',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 11 (tr. 66)',
      badge: { vi: 'Hóa 11 · Bài 11', en: 'Chem 11 · L11' },
      thumbType: 'carotene_extract',
      title: { vi: 'Phương pháp chiết lỏng – lỏng: Tách β-carotene từ nước ép cà rốt bằng Hexane', en: 'Liquid–Liquid Extraction of β-Carotene from Carrot Juice Using Hexane' },
      shortTitle: { vi: 'Chiết β-carotene bằng Hexane', en: 'β-Carotene Extraction' },
      summary: { vi: 'Dùng Phễu chiết 100 mL gắn trên vòng kẹp sắt: rót nước ép cà rốt + Hexane, lắc đều, mở khóa xả khí, để yên tách 2 lớp rồi tháo nút trên mở khóa rút riêng lớp nước dưới và dịch chiết β-carotene/hexane lớp trên!', en: 'Use a 100 mL Separatory Funnel on a retort ring: add carrot juice + hexane, shake, vent vapor, let phases separate, then unstopper and drain the lower aqueous layer separately from the upper orange β-carotene/hexane extract!' },
      steps: {
        vi: [
          'Nhỏ Nước ép cà rốt (cam) và dung môi Hexane (không màu) vào Phễu chiết 100 mL trên vòng kẹp sắt.',
          'Nhấn "Lắc đều" (tạo nhũ tương tạm thời) rồi nhấn "Xả khí" để giải phóng áp suất hơi hexane an toàn → chờ tách 2 lớp rõ (lớp hexane trên nhuộm vàng cam rực rỡ β-carotene)!',
          'Nhấn vào nút thủy tinh trên đỉnh để mở nút, rồi nhấn khóa phễu chiết rút lớp nước phía dưới vào bình tam giác (1) và dịch chiết β-carotene vào bình (2)!'
        ],
        en: [
          'Dispense orange carrot juice and colorless hexane into the 100 mL separatory funnel.',
          'Click "Shake" (forms emulsion) then click "Vent" to release hexane vapor pressure → watch bright orange β-carotene extract into the upper hexane phase!',
          'Click the top glass stopper to unstopper, then open the Teflon stopcock to drain the lower aqueous phase into flask 1 and extract into flask 2!'
        ]
      },
      equations: ['β-carotene (kém phân cực) tan tốt trong Hexane (C₆H₁₄) hơn trong nước → Chiết lỏng–lỏng bằng Phễu chiết'],
      phenomena: { vi: ['Sau khi lắc, xả khí và để yên trong phễu chiết, hỗn hợp tách 2 pha sắc nét: lớp trên vàng cam đậm (β-carotene/hexane), lớp dưới nhạt màu rút tách qua khóa phễu!'], en: ['After shaking, venting, and settling in the separatory funnel, two distinct phases separate and drain cleanly through the stopcock!'] },
      conclusion: { vi: 'Phương pháp chiết lỏng–lỏng dùng phễu chiết tách các chất hòa tan khác nhau trong hai dung môi không trộn lẫn.', en: 'Separatory funnel extraction cleanly isolates solutes between immiscible solvents.' },
      safety: { vi: 'Hexane dễ bay hơi và dễ cháy — nhớ xả khí sau khi lắc và tháo nút trên trước khi mở khóa rút dịch!', en: 'Always vent after shaking and remove the top stopper before draining.' },
      targetGoals: ['carotene_extract'],
      reagents: ['CarrotJuice', 'Hexane'],
      quickTools: ['sep_funnel', 'erlenmeyer', 'dropper'],
      preset: {
        sepFunnels: [{ x: 215, y: 465 }],
        beakers: [
          { x: 231, y: 451, kind: 'erlenmeyer', maxMl: 100, label: 'Hứng nước' },
          { x: 350, y: 465, kind: 'erlenmeyer', maxMl: 100, label: 'Dịch chiết' }
        ],
        bottles: [{ chemId: 'CarrotJuice', x: 485, y: 465 }, { chemId: 'Hexane', x: 585, y: 465 }],
        tools: [{ type: 'dropper', x: 430, y: 245 }, { type: 'dropper', x: 500, y: 245 }]
      }
    },

    {
      id: 'h11_b15_hexane_br2',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 15 (tr. 86)',
      badge: { vi: 'Hóa 11 · Bài 15', en: 'Chem 11 · L15' },
      thumbType: 'organic_bromine',
      title: { vi: 'Phản ứng Bromine hóa Hexane khi đun ấm (~50°C)', en: 'Bromination of Hexane in Warm Water (~50°C)' },
      shortTitle: { vi: 'Bromine hóa Hexane (t°)', en: 'Hexane + Br₂ (50°C)' },
      summary: { vi: 'Trộn Hexane và nước Br₂: ở nhiệt độ thường tách 2 lớp giữ nguyên màu cam; khi ngâm chậu nước nóng (~50–72°C) màu cam nhạt dần do phản ứng thế.', en: 'Hexane + bromine water stays orange in 2 layers at 25°C, then decolorizes upon warming via substitution.' },
      steps: {
        vi: [
          'Nhỏ Hexane và nước Br₂ vào ống nghiệm (ở 25°C tách 2 lớp, chưa mất màu).',
          'Đặt ống nghiệm vào Chậu nước nóng để kích hoạt phản ứng thế bromine vào alkane.',
          'Quan sát màu vàng cam của bromine nhạt dần và mất màu.'
        ],
        en: [
          'Combine hexane and bromine water in a test tube (stays orange at 25°C).',
          'Warm the tube in the hot-water bath.',
          'Observe the orange bromine color gradually fade.'
        ]
      },
      equations: ['C₆H₁₄ + Br₂ —t°/as→ C₆H₁₃Br + HBr'],
      phenomena: { vi: ['Ở nhiệt độ thường nước Br₂ không mất màu; khi ngâm nước nóng màu vàng cam nhạt dần rồi mất màu.'], en: ['Unreactive at room temperature; warming causes the orange bromine color to fade.'] },
      conclusion: { vi: 'Alkane trơ ở điều kiện thường nhưng tham gia phản ứng thế halogen khi đun nóng hoặc chiếu sáng.', en: 'Alkanes undergo free-radical halogen substitution when heated or illuminated.' },
      safety: { vi: 'Nước Br₂ ăn mòn và Hexane dễ cháy — dùng chậu nước nóng an toàn thay vì lửa trần.', en: 'Use the hot-water bath rather than open flame with flammable hexane.' },
      targetGoals: ['hexane_br2_heat'],
      reagents: ['Hexane', 'Br2_aq', 'LitmusBook', 'H2O'],
      quickTools: ['water_bath', 'uv_lamp', 'test_tube', 'tube_rack', 'dropper', 'forceps'],
      preset: {
        racks: [{ x: 100, y: 465, slots: 2, tubes: [true, true] }],
        uvLamps: [{ x: 140, y: 185, uvOn: false }],
        waterBaths: [{ x: 280, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'Hexane', x: 445, y: 465 },
          { chemId: 'Br2_aq', x: 520, y: 465 },
          { chemId: 'H2O', x: 595, y: 465 },
          { chemId: 'LitmusBook', x: 520, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 365, y: 245 }, { type: 'forceps', x: 435, y: 245 }]
      }
    },

    {
      id: 'h11_b15_hexane_ox',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 15 (tr. 88)',
      badge: { vi: 'Hóa 11 · Bài 15', en: 'Chem 11 · L15' },
      thumbType: 'dish_burn',
      title: { vi: 'Phản ứng oxi hóa Hexane (Không làm mất màu KMnO₄; cháy mạnh trong bát sứ)', en: 'Oxidation of Hexane (Inert to KMnO₄; Flammable in Porcelain Dish)' },
      shortTitle: { vi: 'Oxi hóa Hexane (KMnO₄ & Cháy)', en: 'Hexane Oxidation & Burn' },
      summary: { vi: 'Kiểm chứng Hexane hoàn toàn không làm mất màu dd KMnO₄ tím, nhưng khi đốt ~1 mL trong bát sứ thì cháy rực tỏa nhiệt lớn.', en: 'Confirm hexane does not decolorize purple KMnO₄, yet burns brightly when ignited in a porcelain dish.' },
      steps: {
        vi: [
          'Phần 1: Nhỏ Hexane và dd KMnO₄ tím vào ống nghiệm → màu tím hoàn toàn không đổi (tách 2 lớp).',
          'Phần 2: Nhỏ Hexane vào bát sứ chịu nhiệt, châm que đóm trên đèn cồn rồi đưa lại gần bát sứ → Hexane cháy ngọn lửa vàng sáng tỏa nhiệt.'
        ],
        en: [
          'Part 1: Mix hexane + purple KMnO₄ in a test tube → purple color stays intact.',
          'Part 2: Add hexane to the porcelain dish and ignite with a lit splint → bright yellow flame.'
        ]
      },
      equations: ['C₆H₁₄ + KMnO₄ → Không phản ứng', '2C₆H₁₄ + 19O₂ —t°→ 12CO₂ + 14H₂O'],
      phenomena: { vi: ['Ống nghiệm KMnO₄ giữ nguyên màu tím; bát sứ chứa Hexane bùng cháy ngọn lửa sáng rực.'], en: ['Purple KMnO₄ remains unchanged; hexane in the dish burns with a bright luminous flame.'] },
      conclusion: { vi: 'Alkane bền với tác nhân oxi hóa thông thường như KMnO₄ nhưng cháy hoàn toàn trong O₂ tỏa nhiều nhiệt.', en: 'Alkanes resist aqueous KMnO₄ yet combust readily in air.' },
      safety: { vi: 'Chỉ lấy tối đa 1 mL Hexane vào bát sứ và giữ xa lọ gốc.', en: 'Use at most 1 mL hexane in the porcelain dish.' },
      targetGoals: ['dish_hexane_burn'],
      reagents: ['Hexane', 'KMnO4_aq'],
      quickTools: ['porcelain_dish', 'test_tube', 'tube_rack', 'glowing_splint', 'spirit_lamp', 'matchbox', 'dropper'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, false] }],
        dishes: [{ x: 245, y: 465, hasHeatPad: true }],
        spiritLamps: [{ x: 375, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 465, y: 465 }],
        splints: [{ x: 325, y: 280 }],
        bottles: [{ chemId: 'Hexane', x: 555, y: 465 }, { chemId: 'KMnO4_aq', x: 635, y: 465 }],
        tools: [{ type: 'dropper', x: 485, y: 245 }]
      }
    },

    {
      id: 'h11_b16_ethylene_full',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 16 (tr. 99)',
      badge: { vi: 'Hóa 11 · Bài 16', en: 'Chem 11 · L16' },
      thumbType: 'ethylene_rig',
      embeddedUrl: 'embedded/ethylene-lab/index.html?v=20261214a',
      title: { vi: 'Điều chế & thử tính chất Ethylene (Bình cầu 170°C, NaOH, Br₂, KMnO₄ & Đốt cháy)', en: 'Prepare & Test Ethylene (170°C Flask, NaOH Scrubber, Br₂, KMnO₄ & Combustion)' },
      shortTitle: { vi: 'Điều chế & thử Ethylene (C₂H₄)', en: 'Ethylene Lab (Br₂, KMnO₄, Burn)' },
      summary: { vi: 'Hệ thống điều chế C₂H₄ hoàn chỉnh từ Ethanol + H₂SO₄ đặc ở 170°C qua bình rửa khí NaOH (loại SO₂, CO₂), thử làm mất màu nước Br₂, mất màu dd KMnO₄ tạo kết tủa nâu đen MnO₂ và đốt cháy khí C₂H₄.', en: 'Full 2.5D ethylene generation rig from ethanol + conc. H₂SO₄ at 170°C with NaOH gas scrubbing, Br₂ decolorization, KMnO₄ oxidation (brown MnO₂↓), and combustion at a tapered glass nozzle.' },
      steps: {
        vi: [
          'Bật Bếp điện (nút ⏻ trên bếp hoặc bảng điều khiển trái) và điều chỉnh nhiệt độ mục tiêu 170°C để điều chế C₂H₄; giữ Rửa NaOH BẬT để loại SO₂/CO₂.',
          'Quan sát dòng khí sủi bọt qua bình rửa NaOH rồi vào ống nghiệm Nước Br₂ → dung dịch chuyển từ vàng cam → vàng nhạt → không màu.',
          'Nhấn chuyển đầu ống sang ống nghiệm KMnO₄ → dung dịch mất màu tím và xuất hiện kết tủa nâu đen MnO₂.',
          'Chuyển sang nhánh Đốt cháy, gắn đầu vuốt nhọn, quẹt diêm châm đèn cồn (hoặc nhấn Châm lửa C₂H₄) → quan sát ngọn lửa vàng sáng tỏa nhiệt.',
          'Thử tắt Rửa NaOH hoặc thay đổi nhiệt độ (140°C / 200°C) và nhấn Lưu lần đo để so sánh ảnh hưởng của nhiệt độ và tạp chất SO₂.'
        ],
        en: [
          'Turn ON the electric heater at 170°C optimal temperature with NaOH gas scrubbing ON to remove acidic SO₂/CO₂ impurities.',
          'Route gas into Br₂ water and watch orange-amber fade smoothly to colorless.',
          'Switch delivery tube to KMnO₄ solution → purple decolorizes and brown-black MnO₂ precipitate forms.',
          'Switch to Burn C₂H₄, attach the tapered nozzle, light the spirit lamp with a match (or click Ignite C₂H₄) → bright yellow-orange exothermic flame.',
          'Compare NaOH ON vs OFF or 140°C / 170°C / 200°C using Save Run snapshots.'
        ]
      },
      equations: [
        'C₂H₅OH —(H₂SO₄ đặc, 170°C)→ C₂H₄↑ + H₂O',
        'SO₂ + 2NaOH → Na₂SO₃ + H₂O (làm sạch tạp chất khí acid)',
        'CH₂=CH₂ + Br₂ (vàng cam) → CH₂Br–CH₂Br (không màu)',
        '3C₂H₄ + 2KMnO₄ + 4H₂O → 3C₂H₄(OH)₂ + 2MnO₂↓ (nâu đen) + 2KOH',
        'C₂H₄ + 3O₂ —t°→ 2CO₂ + 2H₂O (tỏa nhiều nhiệt)'
      ],
      phenomena: {
        vi: [
          'Ở ~170°C hỗn hợp C₂H₅OH + H₂SO₄ đặc sinh khí C₂H₄ đều đặn đi qua bình rửa khí NaOH.',
          'Nước bromine mất màu vàng cam hoàn toàn; dung dịch KMnO₄ mất màu tím và xuất hiện kết tủa nâu đen MnO₂.',
          'Khi đốt cháy ở đầu ống vuốt nhọn, khí ethylene cháy với ngọn lửa vàng sáng có lõi xanh, tỏa nhiệt mạnh.',
          'Tắt bình rửa NaOH khiến tạp chất SO₂ đi sang gây nhiễu kết quả nhận biết; đun ≥190°C gây carbon hóa.'
        ],
        en: [
          'At ~170°C ethanol/H₂SO₄ evolves steady C₂H₄ through the NaOH scrubber.',
          'Orange Br₂ decolorizes completely; purple KMnO₄ decolorizes yielding dark-brown MnO₂ precipitate.',
          'At the tapered nozzle, C₂H₄ burns with a bright luminous yellow-orange flame.',
          'Bypassing NaOH leaves SO₂ impurity; heating ≥190°C darkens the flask via carbonization.'
        ]
      },
      conclusion: { vi: 'Ethylene có liên kết π kém bền trong nối đôi C=C nên dễ cộng Br₂, bị oxi hóa bởi KMnO₄ và cháy tỏa nhiệt; bình rửa khí NaOH đóng vai trò thiết yếu để loại bỏ tạp chất SO₂, CO₂.', en: 'Ethylene readily reacts with Br₂ and KMnO₄ via its π-bond and burns exothermically; NaOH scrubbing prevents SO₂ false positives.' },
      safety: { vi: 'Khống chế nhiệt độ quanh 170°C để tránh tạo ether (140°C) hoặc carbon hóa (>190°C); chỉ đốt khí sau khi đã đuổi sạch không khí (100%).', en: 'Hold temperature near 170°C to avoid ether formation (140°C) or carbonization (>190°C); ignite only after 100% air purge.' },
      targetGoals: ['ethylene_prep', 'ethylene_br2', 'alkene_kmno4', 'ethylene_burn'],
      reagents: ['Ethanol', 'H2SO4_conc', 'NaOH', 'Br2_aq', 'KMnO4_aq'],
      quickTools: ['ethylene_rig', 'spirit_lamp', 'matchbox'],
      preset: {
        ethyleneRigs: [{ x: 300, y: 465, showKMnO4: true, targetTemp: 170, naohWash: true, destination: 'br2' }],
        spiritLamps: [{ x: 545, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 635, y: 465 }]
      }
    },

    {
      id: 'h11_b16_acetylene',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 16 (Hình 16.6)',
      badge: { vi: 'Hóa 11 · Bài 16', en: 'Chem 11 · L16' },
      thumbType: 'acetylene_rig',
      title: { vi: 'Điều chế & thử tính chất Acetylene (Hình 16.6: CaC₂ + H₂O → NaOH → Br₂ / KMnO₄)', en: 'Prepare & Test Acetylene (Fig. 16.6: CaC₂ + H₂O → NaOH Scrubber → Br₂ / KMnO₄)' },
      shortTitle: { vi: 'Điều chế & thử Acetylene', en: 'Acetylene (CaC₂ + H₂O)' },
      summary: { vi: 'Mô phỏng tương tác lắp ráp rời từng chi tiết chuẩn Hình 16.6: chỉnh giá nâng, kẹp sắt, đặt phễu thủy tinh rót H₂O vào phễu chiết, rót trực tiếp NaOH vào bình rửa khí, nhỏ Br₂ / KMnO₄ bằng ống hút và thao tác ống dẫn khí.', en: 'Fully modular interactive Fig. 16.6 acetylene lab: raise/lower scissor jack, slide/extend dual stand clamps, pour water via glass funnel into the dropping funnel, pour NaOH directly into the gas wash bottle, dispense Br₂/KMnO₄ with a dropper, and move the gas delivery tube.' },
      steps: {
        vi: [
          'Chuẩn bị nước cho phễu chiết: kéo tháo nút thủy tinh đỉnh phễu chiết (giống mở nắp lọ hóa chất) → đặt Phễu thủy tinh lên miệng phễu → đưa Cốc nước (H₂O) lại gần miệng phễu để cốc nghiêng sẵn, rồi chạm vào đáy cốc kéo lên trên để rót nước (thả tay để ngừng, kéo thân cốc ra ngoài và đậy nút phễu lại).',
          'Chuẩn bị bình rửa khí NaOH & ống nghiệm thử: kéo tháo nút cao su 2 lỗ bình rửa khí → kéo mở nắp lọ NaOH → đưa lọ NaOH sát miệng bình để lọ nghiêng sẵn, sau đó chạm đáy lọ kéo lên trên để rót NaOH (thả tay để ngừng, kéo lọ ra đậy nắp và đậy nút 2 lỗ lại); dùng Ống hút nhỏ giọt lấy Nước Br₂ vào ống (1) và dd KMnO₄ vào ống (2).',
          'Mở khóa đỏ phễu chiết (Nhỏ chậm/Nhỏ nhanh) cho H₂O nhỏ xuống CaC₂ → quan sát khí C₂H₂ qua bình NaOH sục vào làm mất màu Nước Br₂ ở ống (1), sau đó kéo đầu ống dẫn khí chuyển sang ống (2) làm mất màu tím KMnO₄ và tạo kết tủa nâu đen MnO₂↓!'
        ],
        en: [
          'Fill the dropping funnel: drag off its top glass stopper (just like uncapping a bottle) → seat the conical glass funnel → hold the H₂O beaker near the funnel rim so it tilts ready, then lift the beaker bottom upward to pour (release to stop, drag body away, remove funnel & replace stopper).',
          'Fill NaOH scrubber & test tubes: unplug the 2-hole stopper → drag off the NaOH bottle cap → hold the NaOH bottle near the wash bottle mouth to tilt ready, then lift the bottle bottom upward to pour (release to stop, move away to recap & reseal the 2-hole stopper); use the dropper for Br₂ in Tube 1 and KMnO₄ in Tube 2.',
          'Turn the red stopcock to drip H₂O onto CaC₂ → watch C₂H₂ scrub through NaOH and decolorize Br₂ in Tube 1, then drag the delivery tube outlet into Tube 2 to decolorize purple KMnO₄ with brown-black MnO₂↓ precipitate!'
        ]
      },
      equations: [
        'CaC₂ + 2H₂O → Ca(OH)₂↓ + C₂H₂↑',
        'H₂S + 2NaOH → Na₂S + 2H₂O (bình rửa khí NaOH loại tạp chất)',
        'CH≡CH + 2Br₂ (nước) → CHBr₂–CHBr₂ (mất màu vàng cam)',
        '3C₂H₂ + 8KMnO₄ → 3(COOK)₂ + 8MnO₂↓ (nâu đen) + 2KOH + 2H₂O',
        'HC≡CH + 2[Ag(NH₃)₂]OH → Ag–C≡C–Ag↓ (vàng nhạt) + 4NH₃ + 2H₂O'
      ],
      phenomena: {
        vi: [
          'Nhỏ từng giọt nước vào CaC₂ thấy phản ứng xảy ra mạnh, tỏa nhiệt, sinh nhiều bọt khí C₂H₂ không màu và xuất hiện vẩn đục trắng Ca(OH)₂ trong bình cầu.',
          'Khí đi qua bình rửa dung dịch NaOH (sủi bọt mạnh) để loại tạp chất H₂S, PH₃, sau đó làm mất màu hoàn toàn nước Br₂ loãng và làm mất màu tím dung dịch KMnO₄ loãng kèm kết tủa nâu đen MnO₂↓.'
        ],
        en: [
          'Water drops onto CaC₂ cause vigorous exothermic evolution of colorless C₂H₂ gas and milky Ca(OH)₂ slurry in the side-arm flask.',
          'Gas scrubs through aqueous NaOH (removing H₂S, PH₃ impurities), then smoothly decolorizes dilute bromine water and decolorizes dilute KMnO₄ with brown-black MnO₂↓ precipitate.'
        ]
      },
      conclusion: { vi: 'Acetylene (C₂H₂) điều chế từ CaC₂ + H₂O có chứa liên kết ba C≡C kém bền nên làm mất màu nước Br₂ loãng, mất màu dd KMnO₄ loãng (tạo MnO₂↓) và tạo kết tủa vàng nhạt Ag₂C₂↓ với AgNO₃/NH₃; bình rửa NaOH giúp làm sạch tạp chất H₂S, PH₃.', en: 'Acetylene from CaC₂ + H₂O contains reactive π bonds in C≡C that decolorize Br₂ and KMnO₄ (yielding MnO₂↓) and precipitate pale-yellow Ag₂C₂↓ with AgNO₃/NH₃; the NaOH wash bottle removes H₂S/PH₃ impurities.' },
      safety: { vi: 'Nhỏ nước từng giọt từ từ bằng khóa phễu chiết để kiểm soát tốc độ thoát khí C₂H₂; dùng phễu thủy tinh khi rót nước, đậy kín các khớp nối ống dẫn khí và nút bình NaOH; tuyệt đối tránh lửa trần.', en: 'Drip water slowly with the stopcock, use a glass funnel when filling, keep tubing sleeves & stoppers tightly sealed, and keep open flames away.' },
      targetGoals: ['cac2_acetylene', 'acetylene_br2', 'acetylene_kmno4'],
      reagents: ['CaC2', 'H2O', 'NaOH', 'Br2_aq', 'KMnO4_aq', 'AgNO3', 'NH3'],
      quickTools: ['acetylene_rig', 'glass_funnel', 'beaker', 'dropper', 'test_tube', 'tube_rack', 'spatula'],
      preset: {
        racks: [{ x: 492, y: 465, slots: 2, tubes: [true, true], tubePresets: [{}, {}] }],
        acetyleneRigs: [{ x: 272, y: 465, waterLevel: 0.18, naohLevel: 0.0, connectRackIdx: 0, connectRackSlot: 0, showLabels: true }],
        beakers: [{ x: 620, y: 465, maxMl: 250, label: 'H₂O', liquidVol: 72, reagents: { H2O: 14 }, liquidRGBA: [212, 238, 255, 0.30] }],
        accessories: [{ type: 'glass_funnel', x: 692, y: 465 }],
        bottles: [
          { chemId: 'NaOH', x: 756, y: 465 },
          { chemId: 'Br2_aq', x: 822, y: 465 },
          { chemId: 'KMnO4_aq', x: 888, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 822, y: 240, yOffsetFromFloor: 175 }]
      }
    },

    {
      id: 'h11_b17_nitrobenzene',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 17 (tr. 105)',
      badge: { vi: 'Hóa 11 · Bài 17', en: 'Chem 11 · L17' },
      thumbType: 'ester_2layer',
      title: { vi: 'Phản ứng Nitro hóa Benzene (H₂SO₄ đặc + HNO₃ đặc → Nitrobenzene vàng)', en: 'Nitration of Benzene (Conc. H₂SO₄ + HNO₃ → Yellow Nitrobenzene)' },
      shortTitle: { vi: 'Nitro hóa Benzene', en: 'Benzene Nitration' },
      summary: { vi: 'Đun cách thủy hỗn hợp Benzene + HNO₃ đặc + H₂SO₄ đặc ở ~72–80°C → tạo chất lỏng nitrobenzene màu vàng nhạt nặng hơn nước lắng xuống đáy.', en: 'Warm benzene with mixed nitrating acid (H₂SO₄ + HNO₃) to form pale-yellow dense nitrobenzene.' },
      steps: {
        vi: [
          'Nhỏ H₂SO₄ đặc, HNO₃ đặc và Benzene vào ống nghiệm.',
          'Đặt ống nghiệm vào Chậu nước nóng 72°C để tiến hành phản ứng nitro hóa.',
          'Quan sát xuất hiện chất lỏng màu vàng nhạt (nitrobenzene) nặng hơn nước lắng xuống lớp dưới.'
        ],
        en: [
          'Combine conc. H₂SO₄, conc. HNO₃, and benzene in a test tube.',
          'Heat in the 72°C water bath.',
          'Observe pale-yellow oily nitrobenzene form and settle below the aqueous layer.'
        ]
      },
      equations: ['C₆H₆ + HNO₃ (đặc) —H₂SO₄ đặc, t°→ C₆H₅NO₂ (lỏng, vàng nhạt) + H₂O'],
      phenomena: { vi: ['Sau khi đun cách thủy xuất hiện lớp chất lỏng màu vàng nhạt mùi hạnh nhân nặng hơn nước.'], en: ['Heating produces a pale-yellow oily nitrobenzene layer denser than water.'] },
      conclusion: { vi: 'Benzene tham gia phản ứng thế electrophile với hỗn hợp HNO₃ đặc / H₂SO₄ đặc tạo nitrobenzene.', en: 'Benzene undergoes electrophilic aromatic nitration with mixed acid.' },
      safety: { vi: 'Benzene và nitrobenzene độc, hỗn hợp acid đặc ăn mòn mạnh.', en: 'Handle aromatic hydrocarbons and concentrated acids with extreme care.' },
      targetGoals: ['benzene_nitration'],
      reagents: ['Benzene', 'HNO3_conc', 'H2SO4_conc'],
      quickTools: ['water_bath', 'ice_bath', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true] }],
        beakers: [{ x: 195, y: 465, maxMl: 100, label: 'Nước lạnh', temp: 20, liquidVol: 68, reagents: { H2O: 12 }, liquidRGBA: [212, 238, 255, 0.28] }],
        waterBaths: [{ x: 345, y: 465, mode: 'hot', temp: 58 }],
        bottles: [
          { chemId: 'Benzene', x: 495, y: 465 },
          { chemId: 'HNO3_conc', x: 565, y: 465 },
          { chemId: 'H2SO4_conc', x: 635, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 410, y: 245 }, { type: 'dropper', x: 475, y: 245 }]
      }
    },

    {
      id: 'h11_b17_benzene_cl2',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 17 (tr. 106)',
      badge: { vi: 'Hóa 11 · Bài 17', en: 'Chem 11 · L17' },
      thumbType: 'cl2_combustion',
      title: { vi: 'Phản ứng cộng Chlorine vào Benzene dưới ánh sáng (Tạo bột trắng C₆H₆Cl₆)', en: 'Photo-Addition of Chlorine to Benzene (White C₆H₆Cl₆ Solid)' },
      shortTitle: { vi: 'Cộng Cl₂ vào Benzene (as)', en: 'Benzene + Cl₂ (UV)' },
      summary: { vi: 'Nhỏ vài giọt Benzene vào bình khí Cl₂ màu vàng lục dưới ánh sáng → khí vàng lục nhạt đi kèm khói trắng và lớp bột trắng C₆H₆Cl₆ bám thành bình.', en: 'Add benzene to a Cl₂ gas jar under light to observe white fumes and white C₆H₆Cl₆ powder depositing.' },
      steps: {
        vi: [
          'Mở nắp kính bình tam giác khí Cl₂ màu vàng lục (có bông tẩm NaOH), nhỏ vài giọt Benzene rồi đậy nắp kín.',
          'Quan sát khi TẮT đèn UV: phản ứng cộng hầu như không xảy ra!',
          'Nhấn nút BẬT Đèn UV 365 nm chiếu xuống bình → màu vàng lục Cl₂ nhạt dần, xuất hiện khói trắng và tinh thể trắng C₆H₆Cl₆ (thuốc trừ sâu 666 đã bị cấm)!'
        ],
        en: [
          'Uncover the yellow-green Cl₂ Erlenmeyer flask, add benzene drops, and replace the lid.',
          'Observe with UV lamp OFF: virtually no addition occurs.',
          'Turn ON the 365 nm UV lamp above the flask → yellow-green Cl₂ fades with white fumes and white solid C₆H₆Cl₆!'
        ]
      },
      equations: ['C₆H₆ + 3Cl₂ —ánh sáng UV→ C₆H₆Cl₆ (bột trắng 1,2,3,4,5,6-hexachlorocyclohexane)'],
      phenomena: { vi: ['Chỉ khi bật đèn UV, màu vàng lục Cl₂ mới nhạt dần kèm khói trắng và lớp bột trắng C₆H₆Cl₆ bám thành bình.'], en: ['Only with UV light ON does yellow-green Cl₂ fade into white fumes and white C₆H₆Cl₆ crystals.'] },
      conclusion: { vi: 'Dưới điều kiện chiếu sáng (UV), benzene tham gia phản ứng cộng chlorine phá vỡ hệ vòng thơm (chất 666 độc hại đã bị cấm sử dụng).', en: 'Under UV light, chlorine adds across benzene (C₆H₆Cl₆ is a banned persistent pesticide).' },
      safety: { vi: 'Cả Benzene, Cl₂ và C₆H₆Cl₆ đều rất độc — chỉ mô phỏng trong bình kín có bông tẩm NaOH.', en: 'Keep reaction strictly enclosed with NaOH cotton.' },
      targetGoals: ['benzene_cl2_add'],
      reagents: ['Benzene'],
      quickTools: ['cl2_jar', 'uv_lamp', 'dropper'],
      preset: {
        uvLamps: [{ x: 280, y: 185, uvOn: false }],
        gasJars: [{ x: 280, y: 465, gasType: 'Cl2', shape: 'erlenmeyer', hasWaterCushion: false }],
        bottles: [{ chemId: 'Benzene', x: 520, y: 465 }],
        tools: [{ type: 'dropper', x: 420, y: 245 }]
      }
    },

    {
      id: 'h11_b17_toluene_kmno4',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 17 (tr. 107)',
      badge: { vi: 'Hóa 11 · Bài 17', en: 'Chem 11 · L17' },
      thumbType: 'oxide_acid_heating',
      title: { vi: 'Phản ứng oxi hóa Toluene vs Benzene bằng dd KMnO₄ / H₂SO₄ (Đun nóng)', en: 'Oxidation of Toluene vs Benzene by Acidic KMnO₄ (Hot-Water Bath)' },
      shortTitle: { vi: 'Toluene vs Benzene + KMnO₄', en: 'Toluene vs Benzene + KMnO₄' },
      summary: { vi: 'Đun cách thủy 2 ống KMnO₄ + H₂SO₄ chứa Benzene và Toluene: ống Toluene làm mất màu tím KMnO₄ hoàn toàn, còn ống Benzene giữ nguyên màu tím.', en: 'Warm acidic KMnO₄ with benzene (stays purple) vs toluene (decolorizes completely to benzoic acid).' },
      steps: {
        vi: [
          'Cho dd KMnO₄ tím và dd H₂SO₄ loãng vào cả 2 ống nghiệm (1) và (2).',
          'Nhỏ Benzene vào ống (1) và Toluene vào ống (2).',
          'Đặt cả hai ống vào Chậu nước nóng 72°C → ống Toluene mất màu tím hoàn toàn, ống Benzene giữ nguyên màu tím!'
        ],
        en: [
          'Add purple KMnO₄ and dilute H₂SO₄ into tubes 1 and 2.',
          'Add benzene to tube 1 and toluene to tube 2.',
          'Warm both in the 72°C water bath → toluene decolorizes KMnO₄ while benzene stays purple!'
        ]
      },
      equations: [
        'C₆H₆ + KMnO₄ (H⁺, t°) → Không phản ứng',
        '5C₆H₅CH₃ + 6KMnO₄ + 9H₂SO₄ —t°→ 5C₆H₅COOH + 3K₂SO₄ + 6MnSO₄ + 14H₂O'
      ],
      phenomena: { vi: ['Khi đun cách thủy, ống chứa Toluene mất màu tím hoàn toàn thành dung dịch trong suốt; ống Benzene không đổi màu.'], en: ['Upon heating, toluene completely decolorizes acidic KMnO₄ while benzene remains bright purple.'] },
      conclusion: { vi: 'Nhóm alkyl (–CH₃) gắn vào vòng thơm bị oxi hóa bởi KMnO₄ đun nóng, giúp phân biệt toluene với benzene.', en: 'Alkyl side chains on toluene oxidize in hot acidic KMnO₄, distinguishing toluene from benzene.' },
      safety: { vi: 'Đun cách thủy an toàn trong chậu nước nóng 72°C.', en: 'Use the water bath instead of open flames.' },
      targetGoals: ['toluene_kmno4'],
      reagents: ['Benzene', 'Toluene', 'KMnO4_aq', 'H2SO4'],
      quickTools: ['water_bath', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 105, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 285, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'Benzene', x: 445, y: 465 },
          { chemId: 'Toluene', x: 520, y: 465 },
          { chemId: 'KMnO4_aq', x: 595, y: 465 },
          { chemId: 'H2SO4', x: 520, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 370, y: 245 }, { type: 'dropper', x: 430, y: 245 }]
      }
    },

    {
      id: 'h11_b19_bromoethane',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 19 (tr. 114)',
      badge: { vi: 'Hóa 11 · Bài 19', en: 'Chem 11 · L19' },
      thumbType: 'halide_ppt',
      title: { vi: 'Phản ứng thủy phân dẫn xuất Halogen (Bromoethane C₂H₅Br + NaOH, t°)', en: 'Hydrolysis of Bromoethane (C₂H₅Br + NaOH, Verified by AgBr↓)' },
      shortTitle: { vi: 'Thủy phân Bromoethane', en: 'Bromoethane Hydrolysis' },
      summary: { vi: 'Đun nóng C₂H₅Br với dd NaOH trong chậu nước nóng để giải phóng ion Br⁻, sau đó acid hóa bằng HNO₃ và nhỏ AgNO₃ → kết tủa vàng nhạt AgBr.', en: 'Warm C₂H₅Br with NaOH to release Br⁻, acidify with HNO₃, and add AgNO₃ to confirm pale-yellow AgBr precipitate.' },
      steps: {
        vi: [
          'Nhỏ Bromoethane (C₂H₅Br) và dd NaOH vào ống nghiệm.',
          'Đặt ống vào Chậu nước nóng 72°C để phản ứng thủy phân tạo ethanol và ion Br⁻.',
          'Nhỏ dd HNO₃ loãng (trung hòa NaOH dư) rồi nhỏ dd AgNO₃ → xuất hiện kết tủa vàng nhạt AgBr!'
        ],
        en: [
          'Combine bromoethane and NaOH in a test tube.',
          'Warm in the 72°C water bath to hydrolyze C₂H₅Br into ethanol + Br⁻.',
          'Acidify with HNO₃ and add AgNO₃ → pale-yellow AgBr precipitates!'
        ]
      },
      equations: ['C₂H₅Br + NaOH —t°→ C₂H₅OH + NaBr', 'NaBr + AgNO₃ → AgBr↓ (vàng nhạt) + NaNO₃'],
      phenomena: { vi: ['Sau khi thủy phân đun nóng, acid hóa và nhỏ AgNO₃ xuất hiện kết tủa vàng nhạt đặc trưng của AgBr.'], en: ['Following warm hydrolysis and acidification, AgNO₃ yields characteristic pale-yellow AgBr.'] },
      conclusion: { vi: 'Dẫn xuất halogen bị thủy phân trong dung dịch kiềm đun nóng tạo alcohol và ion halide.', en: 'Haloalkanes hydrolyze in warm aqueous alkali to form alcohols and halide ions.' },
      safety: { vi: 'Phải trung hòa NaOH dư bằng HNO₃ trước khi nhỏ AgNO₃ để tránh tạo Ag₂O đen.', en: 'Acidify with HNO₃ before adding AgNO₃ to prevent brown Ag₂O.' },
      targetGoals: ['bromoethane_hydro', 'ppt_agbr'],
      reagents: ['Bromoethane', 'NaOH', 'HNO3', 'AgNO3', 'LitmusBook'],
      quickTools: ['water_bath', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 105, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 285, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'Bromoethane', x: 445, y: 465 },
          { chemId: 'NaOH', x: 520, y: 465 },
          { chemId: 'HNO3', x: 595, y: 465 },
          { chemId: 'AgNO3', x: 485, y: 345 },
          { chemId: 'LitmusBook', x: 565, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 375, y: 245 }, { type: 'dropper', x: 435, y: 245 }]
      }
    },

    {
      id: 'h11_b20_ethanol_burn',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 20 (tr. 124)',
      badge: { vi: 'Hóa 11 · Bài 20', en: 'Chem 11 · L20' },
      thumbType: 'dish_burn',
      title: { vi: 'Nghiên cứu phản ứng cháy của Alcohol (Cồn 90° trong bát sứ)', en: 'Combustion of Ethanol (90° Alcohol in Porcelain Dish)' },
      shortTitle: { vi: 'Phản ứng cháy của Alcohol', en: 'Alcohol Combustion' },
      summary: { vi: 'Cho ~1 mL ethanol vào bát sứ và đốt bằng que đóm đang cháy → ngọn lửa xanh lam sáng, tỏa nhiệt mạnh.', en: 'Ignite ~1 mL ethanol in a porcelain dish with a lit wooden splint to observe a clean blue flame.' },
      steps: {
        vi: [
          'Nhỏ ~1 mL Ethanol vào bát sứ chịu nhiệt.',
          'Châm lửa đèn cồn, đốt đầu que đóm rồi đưa vào miệng bát sứ để đốt cháy ethanol.',
          'Quan sát ngọn lửa xanh lam nhạt và lượng nhiệt tỏa ra lớn.'
        ],
        en: [
          'Add ~1 mL ethanol to the porcelain dish.',
          'Light the wooden splint over the spirit lamp and ignite the ethanol.',
          'Observe the clean pale-blue exothermic flame.'
        ]
      },
      equations: ['C₂H₅OH(l) + 3O₂(g) —t°→ 2CO₂(g) + 3H₂O(g)   ΔrH°₂₉₈ = −1367 kJ'],
      phenomena: { vi: ['Ethanol cháy dễ dàng với ngọn lửa xanh lam nhạt, không muội than, tỏa nhiều nhiệt.'], en: ['Ethanol burns with a clean pale-blue flame releasing substantial heat.'] },
      conclusion: { vi: 'Phản ứng cháy của ethanol tỏa nhiệt rất lớn nên ethanol là nhiên liệu sinh học sạch.', en: 'High heat of combustion makes ethanol an effective clean biofuel.' },
      safety: { vi: 'Chỉ lấy không quá 1 mL ethanol mỗi lần thử.', en: 'Use no more than 1 mL ethanol.' },
      targetGoals: ['dish_ethanol_burn'],
      reagents: ['Ethanol_90'],
      quickTools: ['porcelain_dish', 'glowing_splint', 'spirit_lamp', 'matchbox', 'dropper'],
      preset: {
        dishes: [{ x: 250, y: 465, hasHeatPad: true }],
        spiritLamps: [{ x: 405, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 505, y: 465 }],
        splints: [{ x: 350, y: 280 }],
        bottles: [{ chemId: 'Ethanol_90', x: 610, y: 465 }],
        tools: [{ type: 'dropper', x: 510, y: 245 }]
      }
    },

    {
      id: 'h11_b20_glycerol_cuoh2',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 20 (tr. 125)',
      badge: { vi: 'Hóa 11 · Bài 20', en: 'Chem 11 · L20' },
      thumbType: 'cu_complex',
      title: { vi: 'Copper(II) hydroxide tác dụng với Polyalcohol (Glycerol vs Ethanol)', en: 'Cu(OH)₂ Reaction with Polyalcohols (Glycerol vs Ethanol)' },
      shortTitle: { vi: 'Glycerol vs Ethanol + Cu(OH)₂', en: 'Glycerol + Cu(OH)₂' },
      summary: { vi: 'Tạo kết tủa Cu(OH)₂ trong 2 ống: thêm Ethanol (không tan), thêm Glycerol → kết tủa tan tạo dung dịch phức màu xanh lam thẫm trong suốt.', en: 'Add ethanol (no dissolution) vs glycerol (dissolves sky-blue Cu(OH)₂ into deep royal-blue complex).' },
      steps: {
        vi: [
          'Tạo kết tủa xanh lam Cu(OH)₂ trong cả 2 ống (1) và (2) bằng cách trộn CuSO₄ + NaOH.',
          'Nhỏ Ethanol vào ống (1) → kết tủa Cu(OH)₂ không tan.',
          'Nhỏ Glycerol vào ống (2) → kết tủa tan hoàn toàn tạo dung dịch phức màu xanh lam thẫm tuyệt đẹp!'
        ],
        en: [
          'Prepare sky-blue Cu(OH)₂ precipitate in tubes 1 and 2 from CuSO₄ + NaOH.',
          'Add ethanol to tube 1 → precipitate remains undissolved.',
          'Add glycerol to tube 2 → dissolves completely into a deep royal-blue complex!'
        ]
      },
      equations: ['2C₃H₅(OH)₃ + Cu(OH)₂ → [C₃H₅(OH)₂O]₂Cu (dd xanh lam thẫm) + 2H₂O'],
      phenomena: { vi: ['Ống Glycerol hòa tan hoàn toàn kết tủa Cu(OH)₂ tạo dung dịch màu xanh lam thẫm; ống Ethanol không có phản ứng.'], en: ['Glycerol cleanly dissolves Cu(OH)₂ into a deep sapphire-blue solution; ethanol does not.'] },
      conclusion: { vi: 'Phản ứng hòa tan Cu(OH)₂ tạo phức xanh lam thẫm dùng để nhận biết polyalcohol có ít nhất 2 nhóm –OH liền kề.', en: 'Dissolving Cu(OH)₂ into a deep-blue complex identifies polyols with adjacent –OH groups.' },
      safety: { vi: 'Đậy nắp các lọ hóa chất sau khi thao tác.', en: 'Recap bottles after use.' },
      targetGoals: ['ppt_cuoh2', 'polyol_cu_complex'],
      reagents: ['CuSO4', 'NaOH', 'Ethanol', 'Glycerol'],
      quickTools: ['test_tube', 'tube_rack', 'dropper', 'stir_rod'],
      preset: {
        racks: [{ x: 140, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [
          { chemId: 'CuSO4', x: 375, y: 465 },
          { chemId: 'NaOH', x: 455, y: 465 },
          { chemId: 'Ethanol', x: 535, y: 465 },
          { chemId: 'Glycerol', x: 615, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 335, y: 245 }, { type: 'dropper', x: 400, y: 245 }, { type: 'stir_rod', x: 465, y: 245 }]
      }
    },

    {
      id: 'h11_b21_phenol_base',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 21 (tr. 131)',
      badge: { vi: 'Hóa 11 · Bài 21', en: 'Chem 11 · L21' },
      thumbType: 'neutralization_titration',
      title: { vi: 'Tính acid yếu của Phenol (Phenol + NaOH và Na₂CO₃)', en: 'Weak Acidity of Phenol (Reaction with NaOH & Na₂CO₃)' },
      shortTitle: { vi: 'Phenol + NaOH & Na₂CO₃', en: 'Phenol + NaOH / Na₂CO₃' },
      summary: { vi: 'Cho dung dịch Phenol bão hòa (đục nhẹ) tác dụng với NaOH và Na₂CO₃ → dung dịch chuyển hoàn toàn sang trong suốt do tạo muối sodium phenolate tan.', en: 'Turbid saturated phenol turns completely clear upon adding NaOH or Na₂CO₃, forming soluble sodium phenolate.' },
      steps: {
        vi: [
          'Nhỏ dd Phenol vào cả 2 ống (1) và (2) (nhũ tương hơi đục ở nhiệt độ thường).',
          'Nhỏ dd NaOH vào ống (1) và dd Na₂CO₃ vào ống (2).',
          'Quan sát cả hai ống đều chuyển thành dung dịch đồng nhất trong suốt.'
        ],
        en: [
          'Add phenol solution to tubes 1 and 2.',
          'Add NaOH to tube 1 and Na₂CO₃ to tube 2.',
          'Observe both mixtures clarify into homogeneous solutions.'
        ]
      },
      equations: ['C₆H₅OH + NaOH → C₆H₅ONa (tan) + H₂O', 'C₆H₅OH + Na₂CO₃ ⇌ C₆H₅ONa + NaHCO₃'],
      phenomena: { vi: ['Hỗn hợp phenol đục ban đầu chuyển thành dung dịch trong suốt ở cả hai ống nghiệm.'], en: ['Cloudy phenol clears completely in both NaOH and Na₂CO₃.'] },
      conclusion: { vi: 'Phenol có tính acid yếu (mạnh hơn nấc 2 của H₂CO₃ nên phản ứng được với NaOH và Na₂CO₃).', en: 'Phenol is weakly acidic (stronger than HCO₃⁻) and dissolves in both NaOH and Na₂CO₃.' },
      safety: { vi: 'Phenol độc và gây bỏng da — tuyệt đối không tiếp xúc trực tiếp.', en: 'Phenol is toxic and corrosive to skin.' },
      targetGoals: ['phenol_base'],
      reagents: ['Phenol_aq', 'NaOH', 'Na2CO3_aq', 'LitmusBook'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 155, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ darkBackdrop: true }, { darkBackdrop: true }] }],
        bottles: [{ chemId: 'Phenol_aq', x: 390, y: 465 }, { chemId: 'NaOH', x: 470, y: 465 }, { chemId: 'Na2CO3_aq', x: 550, y: 465 }, { chemId: 'LitmusBook', x: 625, y: 465 }],
        tools: [{ type: 'dropper', x: 355, y: 245 }, { type: 'dropper', x: 425, y: 245 }]
      }
    },

    {
      id: 'h11_b21_phenol_br2',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 21 (tr. 131)',
      badge: { vi: 'Hóa 11 · Bài 21', en: 'Chem 11 · L21' },
      thumbType: 'organic_bromine',
      title: { vi: 'Phản ứng thế Bromine vào vòng thơm của Phenol (Kết tủa trắng 2,4,6-tribromophenol)', en: 'Bromination of Phenol (Instant White 2,4,6-Tribromophenol Precipitate)' },
      shortTitle: { vi: 'Phenol + Nước Br₂ (Kết tủa trắng)', en: 'Phenol + Br₂ Water' },
      summary: { vi: 'Nhỏ vài giọt nước Bromine vào dung dịch Phenol 5% → màu vàng cam mất ngay và xuất hiện kết tủa trắng 2,4,6-tribromophenol.', en: 'Add bromine water to 5% phenol → orange color disappears instantly with dense white 2,4,6-tribromophenol precipitate.' },
      steps: {
        vi: [
          'Nhỏ dung dịch Phenol 5% vào ống nghiệm.',
          'Nhỏ từ từ vài giọt nước Bromine (Br₂) vào ống nghiệm.',
          'Quan sát nước Br₂ mất màu ngay lập tức và xuất hiện kết tủa trắng đặc trưng.'
        ],
        en: [
          'Dispense 5% phenol into a test tube.',
          'Add bromine water dropwise.',
          'Observe instant decolorization and white 2,4,6-tribromophenol precipitation.'
        ]
      },
      equations: ['C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ (trắng) + 3HBr'],
      phenomena: { vi: ['Nước bromine mất màu vàng cam ngay lập tức, xuất hiện kết tủa màu trắng (2,4,6-tribromophenol).'], en: ['Bromine water decolorizes instantly forming a dense white precipitate.'] },
      conclusion: { vi: 'Nhóm –OH làm tăng mật độ electron ở vòng benzene nên phenol thế bromine dễ dàng ngay ở nhiệt độ thường không cần xúc tác.', en: 'The activating –OH group allows rapid room-temperature trisubstitution with bromine.' },
      safety: { vi: 'Tránh tiếp xúc da với phenol và nước bromine.', en: 'Avoid skin contact with phenol and bromine.' },
      targetGoals: ['phenol_br2_white'],
      reagents: ['Phenol_aq', 'Br2_aq'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 175, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [{ chemId: 'Phenol_aq', x: 430, y: 465 }, { chemId: 'Br2_aq', x: 540, y: 465 }],
        tools: [{ type: 'dropper', x: 365, y: 245 }, { type: 'dropper', x: 430, y: 245 }]
      }
    },

    {
      id: 'h11_b21_picric',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 21 (tr. 132)',
      badge: { vi: 'Hóa 11 · Bài 21', en: 'Chem 11 · L21' },
      thumbType: 'halide_ppt',
      title: { vi: 'Phản ứng Nitro hóa Phenol — Tổng hợp Picric acid (Tinh thể vàng)', en: 'Nitration of Phenol — Picric Acid Synthesis (Yellow Crystals)' },
      shortTitle: { vi: 'Nitro hóa Phenol (Picric acid)', en: 'Phenol Nitration (Picric)' },
      summary: { vi: 'Cho Phenol phản ứng với H₂SO₄ đặc và HNO₃ đặc khi đun cách thủy → tạo tinh thể picric acid (2,4,6-trinitrophenol) màu vàng tươi.', en: 'React phenol with conc. H₂SO₄ and HNO₃ in a warm water bath to precipitate bright yellow picric acid.' },
      steps: {
        vi: [
          'Nhỏ Phenol, H₂SO₄ đặc và HNO₃ đặc vào ống nghiệm.',
          'Đặt ống vào Chậu nước nóng 72°C để phản ứng nitro hóa hoàn tất.',
          'Quan sát xuất hiện kết tủa tinh thể màu vàng tươi của picric acid (2,4,6-trinitrophenol).'
        ],
        en: [
          'Combine phenol, conc. H₂SO₄, and conc. HNO₃ in a test tube.',
          'Warm in the 72°C hot-water bath.',
          'Observe bright yellow picric acid crystals precipitate.'
        ]
      },
      equations: ['C₆H₅OH + 3HNO₃ (đặc) —H₂SO₄ đặc, t°→ C₆H₂(NO₂)₃OH↓ (vàng, picric acid) + 3H₂O'],
      phenomena: { vi: ['Dung dịch chuyển vàng đậm rồi tách ra kết tủa tinh thể màu vàng tươi của picric acid.'], en: ['The solution turns golden-yellow and deposits bright yellow picric acid crystals.'] },
      conclusion: { vi: 'Phenol dễ dàng tham gia phản ứng nitro hóa vào cả 3 vị trí ortho và para tạo 2,4,6-trinitrophenol.', en: 'Phenol undergoes facile trinitration to yellow 2,4,6-trinitrophenol (picric acid).' },
      safety: { vi: 'Picric acid khô rất dễ nổ; chỉ làm với lượng rất nhỏ trong nước.', en: 'Dry picric acid is shock-sensitive; always keep moist and tiny scale.' },
      targetGoals: ['picric_yellow'],
      reagents: ['Phenol_aq', 'H2SO4_conc', 'HNO3_conc'],
      quickTools: ['water_bath', 'ice_bath', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true] }],
        beakers: [{ x: 195, y: 465, maxMl: 100, label: 'Làm nguội', temp: 18, liquidVol: 68, reagents: { H2O: 12 }, liquidRGBA: [212, 238, 255, 0.28] }],
        waterBaths: [{ x: 345, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'Phenol_aq', x: 495, y: 465 },
          { chemId: 'H2SO4_conc', x: 565, y: 465 },
          { chemId: 'HNO3_conc', x: 635, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 410, y: 245 }, { type: 'dropper', x: 475, y: 245 }]
      }
    },

    {
      id: 'h11_b23_tollens_ch3cho',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 23 (tr. 140)',
      badge: { vi: 'Hóa 11 · Bài 23', en: 'Chem 11 · L23' },
      thumbType: 'silver_mirror',
      title: { vi: 'Phản ứng tráng bạc của Aldehyde (CH₃CHO + Thuốc thử Tollens)', en: 'Aldehyde Silver Mirror Test (CH₃CHO + Tollens Reagent)' },
      shortTitle: { vi: 'CH₃CHO + Thuốc thử Tollens', en: 'Ethanal Silver Mirror' },
      summary: { vi: 'Cho CH₃CHO tác dụng với dung dịch AgNO₃/NH₃ (thuốc thử Tollens) trong nước nóng 72°C → tạo lớp gương bạc sáng bóng trên thành ống.', en: 'Warm ethanal with AgNO₃/NH₃ (Tollens reagent) at 72°C to deposit a reflective metallic silver mirror.' },
      steps: {
        vi: [
          'Nhỏ AgNO₃ và NH₃ vào ống nghiệm để pha thuốc thử Tollens.',
          'Nhỏ thêm vài giọt dd CH₃CHO 5% rồi đặt ống nghiệm vào Chậu nước nóng 72°C.',
          'Quan sát lớp bạc sáng như gương phủ đều trên thành trong ống nghiệm.'
        ],
        en: [
          'Mix AgNO₃ and NH₃ in a test tube to form Tollens reagent.',
          'Add 5% CH₃CHO and lower into the 72°C water bath.',
          'Observe the bright metallic silver mirror coat the tube glass.'
        ]
      },
      equations: ['CH₃CHO + 2[Ag(NH₃)₂]OH —t°→ CH₃COONH₄ + 2Ag↓ (gương bạc) + 3NH₃ + H₂O'],
      phenomena: { vi: ['Xuất hiện lớp kim loại bạc (Ag) trắng sáng bóng bám lên thành trong ống nghiệm.'], en: ['A gleaming silver mirror forms on the inner glass wall.'] },
      conclusion: { vi: 'Aldehyde dễ bị oxi hóa bởi phức [Ag(NH₃)₂]⁺ tạo lớp bạc kim loại đặc trưng.', en: 'Aldehydes reduce Tollens reagent to metallic silver.' },
      safety: { vi: 'Giữ ống nghiệm yên tĩnh trong chậu nước nóng để lớp gương đều đẹp.', en: 'Avoid shaking the tube during mirror deposition.' },
      targetGoals: ['silver_mirror'],
      reagents: ['AgNO3', 'NH3', 'CH3CHO'],
      quickTools: ['water_bath', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 110, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 300, y: 465, mode: 'hot', temp: 72 }],
        bottles: [{ chemId: 'AgNO3', x: 465, y: 465 }, { chemId: 'NH3', x: 545, y: 465 }, { chemId: 'CH3CHO', x: 625, y: 465 }],
        tools: [{ type: 'dropper', x: 410, y: 245 }, { type: 'dropper', x: 470, y: 245 }]
      }
    },

    {
      id: 'h11_b23_cu2o_ch3cho',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 23 (tr. 141)',
      badge: { vi: 'Hóa 11 · Bài 23', en: 'Chem 11 · L23' },
      thumbType: 'brick_red_cu2o',
      title: { vi: 'Oxi hóa Aldehyde bằng Cu(OH)₂ đun nóng (Kết tủa đỏ gạch Cu₂O)', en: 'Oxidation of Aldehyde by Cu(OH)₂ on Heating (Brick-Red Cu₂O↓)' },
      shortTitle: { vi: 'CH₃CHO + Cu(OH)₂ (Đỏ gạch)', en: 'CH₃CHO + Cu(OH)₂ → Cu₂O' },
      summary: { vi: 'Đun nóng hỗn hợp kết tủa xanh lam Cu(OH)₂ với CH₃CHO trong môi trường kiềm → xuất hiện kết tủa đỏ gạch Copper(I) oxide (Cu₂O).', en: 'Heat alkaline Cu(OH)₂ precipitate with CH₃CHO to yield brick-red Cu₂O precipitate.' },
      steps: {
        vi: [
          'Tạo kết tủa xanh lam Cu(OH)₂ bằng cách trộn CuSO₄ + NaOH dư trong ống nghiệm.',
          'Nhỏ thêm dd CH₃CHO 5% rồi đặt vào Chậu nước nóng 72°C (hoặc hơ nóng trên đèn cồn).',
          'Quan sát kết tủa xanh lam chuyển dần sang kết tủa đỏ gạch đặc trưng của Cu₂O!'
        ],
        en: [
          'Precipitate blue Cu(OH)₂ from CuSO₄ + excess NaOH.',
          'Add 5% CH₃CHO and heat in the 72°C bath or over the spirit lamp.',
          'Watch the blue precipitate transform into brick-red Cu₂O!'
        ]
      },
      equations: ['CH₃CHO + 2Cu(OH)₂ + NaOH —t°→ CH₃COONa + Cu₂O↓ (đỏ gạch) + 3H₂O'],
      phenomena: { vi: ['Khi đun nóng, kết tủa xanh lam chuyển thành kết tủa màu đỏ gạch (Cu₂O) lắng xuống đáy ống.'], en: ['On warming, the blue Cu(OH)₂ converts to brick-red Cu₂O precipitate.'] },
      conclusion: { vi: 'Aldehyde khử Cu(OH)₂ trong môi trường kiềm đun nóng tạo kết tủa đỏ gạch Cu₂O.', en: 'Aldehydes reduce alkaline Cu(OH)₂ upon heating to brick-red Cu₂O.' },
      safety: { vi: 'Đun nhẹ trong chậu nước nóng 72°C giúp quan sát sự chuyển màu rất rõ.', en: 'Water-bath heating gives clean, safe color transition.' },
      targetGoals: ['ppt_cuoh2', 'cu2o_brick_red'],
      reagents: ['CuSO4', 'NaOH', 'CH3CHO'],
      quickTools: ['water_bath', 'spirit_lamp', 'matchbox', 'wooden_clamp', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 255, y: 465, mode: 'hot', temp: 72 }],
        spiritLamps: [{ x: 390, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 470, y: 465 }],
        bottles: [{ chemId: 'CuSO4', x: 550, y: 465 }, { chemId: 'NaOH', x: 625, y: 465 }, { chemId: 'CH3CHO', x: 585, y: 345 }],
        tools: [{ type: 'dropper', x: 380, y: 245 }, { type: 'wooden_clamp', x: 465, y: 245 }]
      }
    },

    {
      id: 'h11_b23_iodoform',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 23 (tr. 142)',
      badge: { vi: 'Hóa 11 · Bài 23', en: 'Chem 11 · L23' },
      thumbType: 'halide_ppt',
      title: { vi: 'Phản ứng tạo Iodoform từ Acetone (Kết tủa vàng CHI₃)', en: 'Iodoform Reaction of Acetone (Bright Yellow CHI₃↓)' },
      shortTitle: { vi: 'Phản ứng Iodoform (CHI₃↓)', en: 'Iodoform Test (CHI₃)' },
      summary: { vi: 'Cho Acetone tác dụng với dd I₂/KI trong môi trường NaOH → xuất hiện ngay kết tủa màu vàng tươi Iodoform (CHI₃).', en: 'Combine I₂/KI, NaOH, and acetone to precipitate bright yellow iodoform (CHI₃).' },
      steps: {
        vi: [
          'Nhỏ dd I₂/KI (nâu đỏ) và dd NaOH vào ống nghiệm trên giá đỡ.',
          'Nhỏ tiếp dung dịch Acetone vào hỗn hợp.',
          'Quan sát màu nâu đỏ biến mất và xuất hiện kết tủa màu vàng tươi của iodoform CHI₃!'
        ],
        en: [
          'Add I₂/KI and NaOH into a test tube.',
          'Add acetone.',
          'Watch the brown iodine fade as bright yellow CHI₃ precipitates!'
        ]
      },
      equations: ['CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃↓ (vàng tươi) + CH₃COONa + 3NaI + 3H₂O'],
      phenomena: { vi: ['Xuất hiện kết tủa màu vàng tươi (iodoform CHI₃) có mùi đặc trưng lắng xuống đáy ống.'], en: ['Bright yellow crystalline iodoform (CHI₃) precipitates cleanly.'] },
      conclusion: { vi: 'Các hợp chất carbonyl có nhóm CH₃–CO– (như acetone, ethanal) tham gia phản ứng tạo kết tủa vàng iodoform.', en: 'Methyl ketones and ethanal give a positive yellow iodoform test.' },
      safety: { vi: 'Acetone dễ bay hơi, đậy nút lọ ngay sau khi dùng.', en: 'Recap volatile acetone promptly.' },
      targetGoals: ['iodoform_yellow'],
      reagents: ['I2_aq', 'NaOH', 'Acetone'],
      quickTools: ['test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 165, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [{ chemId: 'I2_aq', x: 405, y: 465 }, { chemId: 'NaOH', x: 495, y: 465 }, { chemId: 'Acetone', x: 585, y: 465 }],
        tools: [{ type: 'dropper', x: 360, y: 245 }, { type: 'dropper', x: 430, y: 245 }]
      }
    },

    {
      id: 'h11_b24_carboxylic',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 24 (tr. 149)',
      badge: { vi: 'Hóa 11 · Bài 24', en: 'Chem 11 · L24' },
      thumbType: 'acid_base_indicators',
      title: { vi: 'Tính acid của Carboxylic acid (CH₃COOH + Quỳ tím, Mg, Na₂CO₃)', en: 'Acidity of Carboxylic Acids (CH₃COOH + Litmus, Mg, Na₂CO₃)' },
      shortTitle: { vi: 'Tính acid của CH₃COOH', en: 'Acidity of CH₃COOH' },
      summary: { vi: 'Khảo sát tính acid yếu của CH₃COOH 10%: làm quỳ tím hóa đỏ hồng dịu, phản ứng với Mg giải phóng H₂ và với Na₂CO₃ giải phóng CO₂.', en: 'Verify weak acidity of CH₃COOH via soft rose-red litmus, H₂ with Mg, and CO₂ with Na₂CO₃.' },
      steps: {
        vi: [
          'Nhỏ 1 giọt CH₃COOH lên mẩu giấy quỳ tím trên mặt kính đồng hồ → hóa đỏ hồng dịu.',
          'Ống (1): Cho mảnh Mg + CH₃COOH → sủi bọt khí H₂ không màu.',
          'Ống (2): Trộn dd Na₂CO₃ + CH₃COOH → sủi bọt khí CO₂ không màu mạnh mẽ.'
        ],
        en: [
          'Test CH₃COOH on purple litmus paper → soft rose-red.',
          'Tube 1: Mg + CH₃COOH → colorless H₂ bubbles.',
          'Tube 2: Na₂CO₃ + CH₃COOH → brisk CO₂ bubbles.'
        ]
      },
      equations: ['Mg + 2CH₃COOH → (CH₃COO)₂Mg + H₂↑', 'Na₂CO₃ + 2CH₃COOH → 2CH₃COONa + H₂O + CO₂↑'],
      phenomena: { vi: ['Quỳ tím hóa đỏ hồng dịu; ống Mg sủi khí H₂; ống Na₂CO₃ sủi khí CO₂.'], en: ['Litmus turns rose-red; Mg evolves H₂; Na₂CO₃ evolves CO₂.'] },
      conclusion: { vi: 'Carboxylic acid có đầy đủ tính chất của acid yếu và mạnh hơn carbonic acid (H₂CO₃).', en: 'Carboxylic acids are weak acids stronger than carbonic acid.' },
      safety: { vi: 'Đậy nút các lọ sau khi thao tác.', en: 'Recap bottles after use.' },
      targetGoals: ['ind_weak_acid', 'mg_acid', 'carbonate_acid_aq'],
      reagents: ['LitmusBook', 'CH3COOH', 'Mg', 'Na2CO3_aq'],
      quickTools: ['test_tube', 'tube_rack', 'watch_glass', 'dropper', 'spatula', 'forceps'],
      preset: {
        racks: [{ x: 115, y: 465, slots: 2, tubes: [true, true] }],
        watchGlasses: [{ x: 265, y: 460 }],
        bottles: [
          { chemId: 'LitmusBook', x: 265, y: 345 },
          { chemId: 'CH3COOH', x: 410, y: 465 },
          { chemId: 'Mg', x: 500, y: 465 },
          { chemId: 'Na2CO3_aq', x: 590, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 365, y: 245 }, { type: 'spatula', x: 430, y: 245 }, { type: 'forceps', x: 495, y: 245 }]
      }
    },

    {
      id: 'h11_b24_ester_ethyl_acetate',
      topic: 'organic',
      grade: 'hoa11',
      lesson: 'Bài 24 (tr. 150)',
      badge: { vi: 'Hóa 11 · Bài 24', en: 'Chem 11 · L24' },
      thumbType: 'ester_2layer',
      title: { vi: 'Điều chế Ethyl acetate (Phản ứng Ester hóa thuận nghịch, tách 2 lớp)', en: 'Synthesis of Ethyl Acetate (Reversible Esterification, 2-Phase)' },
      shortTitle: { vi: 'Điều chế Ethyl acetate', en: 'Ethyl Acetate Synthesis' },
      summary: { vi: 'Đun cách thủy Ethanol + Acetic acid đặc + H₂SO₄ đặc ở 60–70°C thu lớp ester ethyl acetate không màu nổi trên dung dịch NaCl bão hòa.', en: 'Heat ethanol + acetic acid + conc. H₂SO₄ at 72°C to obtain a colorless upper layer of ethyl acetate.' },
      steps: {
        vi: [
          'Nhỏ Ethanol, CH₃COOH và H₂SO₄ đặc vào ống nghiệm.',
          'Ngâm ống nghiệm trong Chậu nước nóng 72°C (bật 2×–4× nếu muốn quan sát nhanh).',
          'Quan sát sau ~30 giây gia nhiệt: lớp ester Ethyl acetate trong suốt không màu tách rõ ở phía trên với đường mặt thoáng sắc nét!'
        ],
        en: [
          'Mix ethanol, acetic acid, and conc. H₂SO₄ in a test tube.',
          'Immerse in the 72°C hot-water bath.',
          'Watch crystal-clear colorless ethyl acetate separate into a distinct upper layer.'
        ]
      },
      equations: ['CH₃COOH + C₂H₅OH ⇌(H₂SO₄ đặc, t°) CH₃COOC₂H₅ + H₂O'],
      phenomena: { vi: ['Hỗn hợp ban đầu đồng nhất tách rõ thành 2 lớp chất lỏng trong suốt không màu — lớp trên là Ethyl acetate nhẹ hơn nước.'], en: ['The homogeneous mixture separates cleanly into two crystal-clear colorless layers with ethyl acetate on top.'] },
      conclusion: { vi: 'Dung dịch NaCl bão hòa làm tăng khối lượng riêng lớp nước và giảm độ tan của ester giúp tách lớp sắc nét.', en: 'Saturated NaCl salting-out enhances phase separation of the colorless ester.' },
      safety: { vi: 'Cẩn thận khi nhỏ H₂SO₄ đặc và thao tác với nước nóng.', en: 'Handle conc. H₂SO₄ and hot water safely.' },
      targetGoals: ['ester_2layer'],
      reagents: ['Ethanol', 'CH3COOH', 'H2SO4_conc', 'NaCl_sat'],
      quickTools: ['water_bath', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 110, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ boilingChips: true }, {}] }],
        waterBaths: [{ x: 300, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'Ethanol', x: 465, y: 465 },
          { chemId: 'CH3COOH', x: 540, y: 465 },
          { chemId: 'H2SO4_conc', x: 615, y: 465 },
          { chemId: 'NaCl_sat', x: 540, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 400, y: 245 }, { type: 'dropper', x: 460, y: 245 }]
      }
    }
  ];

  NS.EXP_HOA11 = EXP_HOA11;
})(window);
