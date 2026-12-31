/* ==========================================================================
   ChemLab Studio 2.5D — KHTN 8 (Phân môn Hóa học — Kết nối tri thức)
   Đầy đủ 17 thí nghiệm SGK (Bài 1 → Bài 11)
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});

  const EXP_KHTN8 = [
    {
      id: 'k8_b1_ph_meter',
      topic: 'acid_base',
      grade: 'khtn8',
      lesson: 'Bài 1 (tr. 8)',
      badge: { vi: 'KHTN 8 · Bài 1', en: 'Sci 8 · L1' },
      thumbType: 'ph_meter',
      title: { vi: 'Sử dụng thiết bị đo pH xác định pH của một số mẫu', en: 'Measure pH of Everyday Samples Using Digital pH Meter' },
      shortTitle: { vi: 'Đo pH bằng bút đo pH', en: 'Digital pH Measurement' },
      summary: { vi: 'Dùng bút đo pH điện tử đo lần lượt nước chanh, nước mưa, nước máy và nước vôi trong để đọc giá trị pH.', en: 'Dip the digital pH meter probe into lemon juice, rainwater, tap water, and limewater to read exact pH.' },
      steps: {
        vi: [
          'Kéo bút đo pH điện tử nhúng lần lượt vào 4 cốc mẫu riêng (Nước chanh, Nước mưa, Nước máy, Nước vôi trong) — tuyệt đối KHÔNG nhúng vào lọ gốc!',
          'Giữa các lần đo, nhúng đầu dò qua Bình tia nước cất H₂O cất và thấm nhẹ trên giấy lọc để đầu dò sạch, tránh sai số pH.',
          'Đọc chỉ số pH hiển thị 2 chữ số thập phân trên màn hình LCD của bút đo và phân loại Acid / Trung tính / Base.'
        ],
        en: [
          'Dip the digital pH meter probe into each of the 4 sample beakers (Lemon juice, Rainwater, Tap water, Limewater) — never dip directly into stock bottles!',
          'Rinse the glass sensing bulb with the distilled water wash bottle and blot on filter paper between samples.',
          'Read the 2-decimal pH value on the LCD screen and classify Acidic / Neutral / Alkaline.'
        ]
      },
      equations: ['pH < 7: Môi trường acid (nước chanh ≈ 2,40; nước mưa ≈ 5,80)', 'pH ≈ 7: Trung tính (nước máy ≈ 7,10)', 'pH > 7: Môi trường base (nước vôi trong ≈ 12,20)'],
      phenomena: {
        vi: ['Bút đo pH hiển thị chính xác 2 chữ số thập phân của cả 4 cốc mẫu sau khi tráng sạch đầu dò bằng nước cất.'],
        en: ['The digital probe displays accurate 2-decimal pH readings across all 4 sample beakers when rinsed cleanly between tests.']
      },
      conclusion: { vi: 'Thiết bị đo pH cho phép xác định nhanh và chính xác độ acid – base của dung dịch thực tế; luôn lấy mẫu ra cốc riêng và tráng rửa đầu dò.', en: 'A digital pH meter accurately quantifies acidity and alkalinity when using separate sample beakers and rinsing probes.' },
      safety: { vi: 'Không nhúng đầu dò vào lọ hóa chất gốc; tráng rửa đầu dò bằng bình tia nước cất giữa mỗi lần đo.', en: 'Never dip probes into stock bottles; rinse with distilled water between readings.' },
      targetGoals: ['ph_measured'],
      reagents: ['LemonJuice', 'RainWater', 'TapWater', 'CaOH2'],
      quickTools: ['ph_meter', 'beaker', 'wash_bottle', 'filter_paper'],
      preset: {
        beakers: [
          { x: 110, y: 465, maxMl: 100, label: 'Chanh', sampleId: 'LemonJuice', liquidVol: 60, reagents: { LemonJuice: 8 }, liquidRGBA: [254, 240, 138, 0.52] },
          { x: 205, y: 465, maxMl: 100, label: 'Nước mưa', sampleId: 'RainWater', liquidVol: 60, reagents: { RainWater: 8 }, liquidRGBA: [216, 238, 252, 0.28] },
          { x: 300, y: 465, maxMl: 100, label: 'Nước máy', sampleId: 'TapWater', liquidVol: 60, reagents: { TapWater: 8 }, liquidRGBA: [220, 242, 255, 0.24] },
          { x: 395, y: 465, maxMl: 100, label: 'Ca(OH)₂', sampleId: 'CaOH2', liquidVol: 60, reagents: { CaOH2: 8 }, liquidRGBA: [232, 246, 255, 0.30] }
        ],
        accessories: [
          { type: 'wash_bottle', x: 525, y: 465 },
          { type: 'filter_paper', x: 620, y: 465 }
        ],
        instruments: [{ type: 'ph_meter', x: 255, y: 245 }]
      }
    },

    {
      id: 'k8_b2_water_phase',
      topic: 'kinetics',
      grade: 'khtn8',
      lesson: 'Bài 2 (tr. 11)',
      badge: { vi: 'KHTN 8 · Bài 2', en: 'Sci 8 · L2' },
      thumbType: 'water_phase',
      title: { vi: 'Biến đổi vật lí: Sự chuyển thể của nước (Đá → Lỏng → Hơi)', en: 'Physical Change: Phase Transitions of Water (Ice → Liquid → Steam)' },
      shortTitle: { vi: 'Sự chuyển thể của nước', en: 'Water Phase Change' },
      summary: { vi: 'Đun nóng nước đá viên trong ống/bình trên đèn cồn: nước đá nóng chảy ở 0°C và tiếp tục đun đến 100°C sôi thành hơi nước mà không tạo chất mới.', en: 'Heat ice over a spirit lamp to observe melting at 0°C and boiling to steam at 100°C with no new substance formed.' },
      steps: {
        vi: [
          'Mở nắp đèn cồn, quẹt diêm châm lửa và đẩy đèn cồn vào bên dưới kiềng sắt lưới tản nhiệt đang đặt cốc nước đá 0°C (có mặt kính đồng hồ úp hờ).',
          'Nhúng nhiệt kế vào cốc và theo dõi đường bình nhiệt: nhiệt độ dừng quanh 0°C đến khi đá tan hết thành nước lỏng.',
          'Tiếp tục đun lên 100°C: nhiệt độ giữ ổn định tại 100°C khi nước sôi mạnh và xuất hiện giọt nước lỏng ngưng tụ trên mặt kính đồng hồ.'
        ],
        en: [
          'Uncap and light the spirit lamp, then slide it beneath the tripod gauze supporting the 0°C ice beaker (covered with a watch glass).',
          'Dip the thermometer into the beaker and observe the 0°C melting plateau until all ice liquefies.',
          'Continue heating to the 100°C boiling plateau and observe liquid water droplets condensing on the watch glass lid.'
        ]
      },
      equations: ['H₂O (rắn, 0°C) —t°→ H₂O (lỏng) —100°C→ H₂O (hơi) —ngưng tụ→ H₂O (lỏng)', 'Không có chất mới tạo thành → Biến đổi vật lí'],
      phenomena: {
        vi: ['Nước đá tan ở 0°C (nhiệt kế dừng quanh 0°C), sau đó nóng dần lên 100°C sôi mạnh và ngưng tụ thành các giọt nước trên mặt kính đồng hồ.'],
        en: ['Ice melts at a constant 0°C plateau, heats to 100°C boiling plateau, and condenses as water droplets on the watch glass.']
      },
      conclusion: { vi: 'Sự chuyển thể rắn → lỏng → hơi → lỏng của nước giữ nguyên bản chất H₂O nên là biến đổi vật lí.', en: 'Water phase transitions preserve H₂O identity and are purely physical changes.' },
      safety: { vi: 'Đặt cốc vững vàng trên lưới tản nhiệt kiềng sắt; tắt đèn cồn bằng nắp thủy tinh.', en: 'Rest the beaker stably on the tripod wire gauze; extinguish with the glass cap.' },
      targetGoals: ['ice_melt', 'water_boil'],
      reagents: ['Ice', 'H2O'],
      quickTools: ['tripod', 'beaker', 'thermometer', 'spirit_lamp', 'matchbox', 'spatula'],
      preset: {
        tripods: [{ x: 255, y: 465 }],
        beakers: [{ x: 255, y: 369, maxMl: 250, temp: 0, watchGlassLid: true, solids: ['Ice', 'Ice', 'Ice'], liquidVol: 14, reagents: { H2O: 3 }, liquidRGBA: [216, 240, 255, 0.26] }],
        accessories: [{ type: 'thermometer', x: 350, y: 340, readingTemp: 0 }],
        spiritLamps: [{ x: 435, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 535, y: 465 }],
        bottles: [{ chemId: 'Ice', x: 625, y: 465 }],
        tools: [{ type: 'spatula', x: 560, y: 245 }]
      }
    },

    {
      id: 'k8_b2_fe_s_change',
      topic: 'metal',
      grade: 'khtn8',
      lesson: 'Bài 2 (tr. 12)',
      badge: { vi: 'KHTN 8 · Bài 2', en: 'Sci 8 · L2' },
      thumbType: 'fe_s_magnet',
      title: { vi: 'Biến đổi hóa học: Đun hỗn hợp bột Fe và S (Thử nam châm)', en: 'Chemical Change: Heating Iron & Sulfur Mixture (Magnet Test)' },
      shortTitle: { vi: 'Biến đổi hóa học Fe + S', en: 'Fe + S Chemical Change' },
      summary: { vi: 'So sánh hỗn hợp bột Fe + S trước khi đun (bị nam châm hút) và chất rắn đen FeS tạo thành sau khi đun nóng (không còn bị nam châm hút).', en: 'Compare Fe + S powder before heating (magnetic) with black FeS formed after heating (non-magnetic).' },
      steps: {
        vi: [
          'Kéo Nam châm di chuyển dọc theo ống nghiệm (1) chứa hỗn hợp bột Fe + S chưa đun → quan sát bột sắt di chuyển bám theo thanh nam châm.',
          'Điều chỉnh chiều dài/cao thấp của kẹp sắt giá đỡ, châm lửa đèn cồn và đưa ngọn lửa sát đáy ống nghiệm (2) chứa hỗn hợp bột Fe + S.',
          'Quan sát ngọn lửa tản đều quanh đáy ống, hỗn hợp nóng đỏ rồi lan dần ra hết khối rắn tạo FeS đen (không nổ). Đưa Nam châm lại gần → không còn bị hút.'
        ],
        en: [
          'Move the magnet along unheated tube (1) containing Fe + S powder → watch iron filings follow the magnet smoothly.',
          'Adjust the iron clamp arm length/height, light the spirit lamp, and heat tube (2) containing Fe + S powder.',
          'Watch the flame wrap around the tube, a red-hot glow spread calmly through the mixture forming black FeS (no explosion), which is no longer magnetic.'
        ]
      },
      equations: ['Fe (bột xám, có từ tính) + S (bột vàng) —t°→ FeS (rắn đen, không có từ tính)'],
      phenomena: {
        vi: ['Ống (1) chưa đun: bột sắt Fe bị nam châm hút và di chuyển theo thanh nam châm.', 'Ống (2) đun nóng: hỗn hợp nóng đỏ rực rồi lan dần ra toàn bộ hỗn hợp (không nổ), chuyển thành chất rắn đen xám FeS không còn bị nam châm hút.'],
        en: ['Unheated tube (1): iron powder tracks the moving magnet.', 'Heated tube (2): red-hot glow propagates smoothly across the entire mixture without explosion, yielding black non-magnetic FeS.']
      },
      conclusion: { vi: 'Khi đun nóng Fe và S đã tạo thành chất mới (FeS) có tính chất khác hẳn ban đầu → Biến đổi hóa học.', en: 'Heating Fe and S produces a new compound (FeS) with completely different properties.' },
      safety: { vi: 'Đun tập trung vào hỗn hợp trên giá sắt và tắt đèn cồn bằng nắp đậy.', en: 'Heat safely on the iron stand and extinguish with the glass cap.' },
      targetGoals: ['magnet_fe_pull', 'fe_s_reaction'],
      reagents: ['Fe', 'S'],
      quickTools: ['magnet', 'spirit_lamp', 'matchbox', 'iron_stand', 'spatula'],
      preset: {
        racks: [{ x: 110, y: 465, slots: 2, tubes: [true, false], tubePresets: [{ solids: ['Fe', 'S'], feMixed: true, tubeLabel: 'Fe:S 7:4' }] }],
        ironStands: [{ x: 250, y: 465, clampY: 295, hasTube: true, tubeSolids: ['Fe', 'S'], tubeLabel: 'Đun nóng' }],
        spiritLamps: [{ x: 402, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 510, y: 465 }],
        instruments: [{ type: 'magnet', x: 205, y: 245 }],
        bottles: [{ chemId: 'Fe', x: 590, y: 465 }, { chemId: 'S', x: 655, y: 465 }]
      }
    },

    {
      id: 'k8_b2_reaction_signs',
      topic: 'acid_base',
      grade: 'khtn8',
      lesson: 'Bài 2 (tr. 14)',
      badge: { vi: 'KHTN 8 · Bài 2', en: 'Sci 8 · L2' },
      thumbType: 'salt_double_displacement',
      title: { vi: 'Dấu hiệu nhận biết có chất mới tạo thành (Zn+HCl, NaOH+CuSO₄)', en: 'Signs of Chemical Reaction (Gas & Precipitate Formation)' },
      shortTitle: { vi: 'Dấu hiệu phản ứng hóa học', en: 'Signs of a Reaction' },
      summary: { vi: 'Thực hiện 3 ống nghiệm song song: HCl + Zn (sủi bọt khí), HCl + BaCl₂ (không đổi) và NaOH + CuSO₄ (kết tủa xanh lam).', en: 'Compare HCl + Zn (H₂ gas bubbles), HCl + BaCl₂ (no reaction), and NaOH + CuSO₄ (blue Cu(OH)₂ precipitate).' },
      steps: {
        vi: [
          'Ống (1): Cho hạt Zn rồi nhỏ dd HCl loãng → quan sát sủi bọt khí H₂ không màu.',
          'Ống (2): Nhỏ dd BaCl₂ rồi thêm dd HCl → không có dấu hiệu tạo chất mới.',
          'Ống (3): Cho dd CuSO₄ rồi nhỏ dd NaOH → xuất hiện kết tủa xanh lam Cu(OH)₂.'
        ],
        en: [
          'Tube 1: Add Zn + dilute HCl → brisk colorless H₂ bubbling.',
          'Tube 2: Mix BaCl₂ + HCl → no visible reaction.',
          'Tube 3: Mix CuSO₄ + NaOH → sky-blue Cu(OH)₂ precipitate.'
        ]
      },
      equations: ['Zn + 2HCl → ZnCl₂ + H₂↑', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ (xanh lam) + Na₂SO₄'],
      phenomena: { vi: ['Ống (1) sủi bọt khí không màu; ống (2) vẫn trong suốt; ống (3) xuất hiện kết tủa xanh lam.'], en: ['Tube 1 bubbles vigorously; Tube 2 stays clear; Tube 3 forms blue precipitate.'] },
      conclusion: { vi: 'Dấu hiệu nhận biết phản ứng hóa học: xuất hiện chất khí, chất kết tủa, thay đổi màu sắc hoặc tỏa nhiệt/phát sáng.', en: 'Gas evolution, precipitate formation, color change, and heat signal chemical reactions.' },
      safety: { vi: 'Dùng ống hút riêng hoặc tránh để acid và base lẫn vào lọ gốc.', en: 'Avoid cross-contaminating reagent bottles.' },
      targetGoals: ['zn_acid', 'ppt_cuoh2'],
      reagents: ['Zn', 'HCl', 'BaCl2', 'CuSO4', 'NaOH'],
      quickTools: ['test_tube', 'tube_rack', 'dropper', 'spatula'],
      preset: {
        racks: [
          { x: 105, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: '(1)' }, { tubeLabel: '(2)' }] },
          { x: 255, y: 465, slots: 2, tubes: [true, false], tubePresets: [{ tubeLabel: '(3)' }] }
        ],
        bottles: [
          { chemId: 'Zn', x: 385, y: 465 },
          { chemId: 'HCl', x: 455, y: 465 },
          { chemId: 'BaCl2', x: 525, y: 465 },
          { chemId: 'CuSO4', x: 595, y: 465 },
          { chemId: 'NaOH', x: 665, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 330, y: 245 }, { type: 'dropper', x: 390, y: 245 }, { type: 'spatula', x: 450, y: 245 }]
      }
    },

    {
      id: 'k8_b4_solutions',
      topic: 'acid_base',
      grade: 'khtn8',
      lesson: 'Bài 4 (tr. 20)',
      badge: { vi: 'KHTN 8 · Bài 4', en: 'Sci 8 · L4' },
      thumbType: 'metal_salt_displacement',
      title: { vi: 'Nhận biết dung dịch, chất tan và dung môi (NaCl, CuSO₄, Sữa bột)', en: 'Identify Solutions, Solutes & Solvents (NaCl, CuSO₄, Milk Powder)' },
      shortTitle: { vi: 'Dung dịch, chất tan, dung môi', en: 'Solutions & Solutes' },
      summary: { vi: 'Hòa tan muối ăn NaCl, CuSO₄, sữa bột và lượng dư NaCl vào nước để phân biệt dung dịch chưa bão hòa, bão hòa và huyền phù.', en: 'Dissolve NaCl, CuSO₄, milk powder, and excess NaCl in water to distinguish true solutions, saturated solutions, and suspensions.' },
      steps: {
        vi: [
          'Kéo lọ nước cất (H₂O) lại gần miệng từng cốc thủy tinh 250 mL → lọ tự nghiêng và hiện thanh chọn thể tích nước để rót vào 4 cốc.',
          'Dùng thìa xúc ít NaCl (cốc 1), hạt CuSO₄ xanh (cốc 2), sữa bột (cốc 3) và nhiều NaCl dư (cốc 4).',
          'Dùng Đũa thủy tinh khuấy đều từng cốc để quan sát dung dịch trong suốt, dung dịch có màu xanh lam, huyền phù đục và dung dịch bão hòa.'
        ],
        en: [
          'Bring the distilled water bottle near each 250 mL beaker → the bottle tilts and opens a volume slider to pour exact water volumes.',
          'Use the spatula to add NaCl (beaker 1), blue CuSO₄ granules (beaker 2), milk powder (beaker 3), and excess NaCl (beaker 4).',
          'Stir each beaker with the glass stirring rod to observe clear solutions, sky-blue CuSO₄ solution, cloudy suspension, and saturated solution.'
        ]
      },
      equations: ['Dung dịch = Hỗn hợp đồng nhất của chất tan và dung môi (H₂O)'],
      phenomena: { vi: ['Cốc 1: NaCl tan hết tạo dd trong suốt; Cốc 2: hạt CuSO₄ xanh tan khi khuấy tạo dd xanh lam trong suốt; Cốc 3: sữa bột tạo hỗn hợp đục; Cốc 4: NaCl dư lắng đáy (bão hòa).'], en: ['Beaker 1: clear NaCl solution; Beaker 2: blue CuSO₄ granules dissolve on stirring into sky-blue solution; Beaker 3: cloudy milk suspension; Beaker 4: saturated NaCl with settled crystals.'] },
      conclusion: { vi: 'Dung dịch là hỗn hợp đồng nhất; tại một nhiệt độ xác định, dung dịch không thể hòa tan thêm chất tan gọi là dung dịch bão hòa.', en: 'A true solution is homogeneous; a saturated solution holds the maximum dissolved solute at that temperature.' },
      safety: { vi: 'Không nếm hóa chất trong phòng thí nghiệm kể cả muối ăn thí nghiệm.', en: 'Never taste laboratory chemicals.' },
      targetGoals: ['dissolve_nacl', 'dissolve_cuso4', 'suspension_milk'],
      reagents: ['H2O', 'NaCl_s', 'CuSO4_s', 'MilkPwd'],
      quickTools: ['beaker', 'stir_rod', 'spatula', 'dropper'],
      preset: {
        beakers: [
          { x: 92, y: 465, label: '1 · NaCl' },
          { x: 186, y: 465, label: '2 · CuSO₄' },
          { x: 280, y: 465, label: '3 · Sữa' },
          { x: 374, y: 465, label: '4 · Bão hòa' }
        ],
        bottles: [
          { chemId: 'H2O', x: 472, y: 465, isOpen: true },
          { chemId: 'NaCl_s', x: 540, y: 465 },
          { chemId: 'CuSO4_s', x: 608, y: 465 },
          { chemId: 'MilkPwd', x: 676, y: 465 }
        ],
        tools: [{ type: 'stir_rod', x: 385, y: 245 }, { type: 'spatula', x: 455, y: 245 }]
      }
    },

    {
      id: 'k8_b4_saline_09',
      topic: 'acid_base',
      grade: 'khtn8',
      lesson: 'Bài 4 (tr. 22–23)',
      badge: { vi: 'KHTN 8 · Bài 4', en: 'Sci 8 · L4' },
      thumbType: 'scale_mass',
      title: { vi: 'Thực hành pha 100 gam dung dịch muối ăn nồng độ 0,9% (Nước muối sinh lí)', en: 'Prepare 100 g of 0.9% Physiological Saline Solution (NaCl)' },
      shortTitle: { vi: 'Pha 100 g dd NaCl 0,9%', en: 'Prepare 0.9% NaCl' },
      summary: { vi: 'Tính toán khối lượng chất tan (0,9 g NaCl) và dung môi (99,1 g H₂O), cân trên cân điện tử và hòa tan tạo dung dịch NaCl 0,9%.', en: 'Calculate 0.9 g NaCl + 99.1 g H₂O, weigh on the electronic balance, and dissolve to prepare 0.9% saline.' },
      steps: {
        vi: [
          'Tính toán: m(NaCl) = 100 × 0,9% = 0,90 g; m(H₂O) = 100 − 0,90 = 99,10 g (≈ 99,1 mL nước cất).',
          'Đặt Mặt kính đồng hồ lên đĩa Cân điện tử 0,01 g, bấm nút TARE về 0,00 g rồi dùng thìa xúc đúng 0,90 g NaCl.',
          'Rót ~99,1 mL nước cất từ lọ H₂O qua Ống đong 100 mL vào Cốc 250 mL, cho NaCl vào và dùng Đũa thủy tinh khuấy tan hoàn toàn tạo 100,0 g dd NaCl 0,9%!'
        ],
        en: [
          'Calculate: m(NaCl) = 0.90 g and m(H₂O) = 99.10 g (~99.1 mL distilled water).',
          'Place the watch glass on the 0.01 g balance, press TARE to 0.00 g, and weigh 0.90 g NaCl with the spatula.',
          'Measure ~99.1 mL water with the 100 mL graduated cylinder into the 250 mL beaker, add NaCl, and stir with the glass rod to prepare 100.0 g of 0.9% saline!'
        ]
      },
      equations: ['C% = (m_ct / m_dd) × 100% = (0,90 / 100,0) × 100% = 0,9%'],
      phenomena: { vi: ['Trừ bì TARE về 0,00 g, cân đúng 0,90 g NaCl, đong 99,1 mL H₂O và khuấy tan trong suốt trong cốc 250 mL.'], en: ['After taring to 0.00 g, 0.90 g NaCl dissolves cleanly in 99.1 mL H₂O in the 250 mL beaker.'] },
      conclusion: { vi: 'Nắm vững quy trình tính toán, trừ bì cân 0,01 g và đong pha chế đúng dung dịch theo nồng độ phần trăm C%.', en: 'Proper taring, accurate weighing, and volumetric measuring ensure exact percent-by-mass concentration.' },
      safety: { vi: 'Đặt mặt kính và cốc nhẹ nhàng chính giữa đĩa cân điện tử.', en: 'Center glassware gently on the balance pan.' },
      targetGoals: ['dissolve_nacl', 'scale_weighed'],
      reagents: ['NaCl_s', 'H2O'],
      quickTools: ['scale', 'watch_glass', 'grad_cylinder', 'beaker', 'stir_rod', 'spatula'],
      preset: {
        instruments: [{ type: 'scale', x: 140, y: 465 }],
        watchGlasses: [{ x: 140, y: 416 }],
        beakers: [
          { x: 275, y: 465, kind: 'grad_cylinder', maxMl: 100, label: '100 mL' },
          { x: 390, y: 465, kind: 'beaker', maxMl: 250, label: 'Pha 100g' }
        ],
        bottles: [{ chemId: 'NaCl_s', x: 525, y: 465 }, { chemId: 'H2O', x: 615, y: 465, isOpen: true }],
        tools: [{ type: 'spatula', x: 465, y: 245 }, { type: 'stir_rod', x: 540, y: 245 }]
      }
    },

    {
      id: 'k8_b5_conservation_mass',
      topic: 'kinetics',
      grade: 'khtn8',
      lesson: 'Bài 5 (tr. 24)',
      badge: { vi: 'KHTN 8 · Bài 5', en: 'Sci 8 · L5' },
      thumbType: 'scale_mass',
      title: { vi: 'Thí nghiệm chứng minh Định luật bảo toàn khối lượng (BaCl₂ + Na₂SO₄)', en: 'Law of Conservation of Mass (BaCl₂ + Na₂SO₄ on Balance)' },
      shortTitle: { vi: 'Bảo toàn khối lượng', en: 'Conservation of Mass' },
      summary: { vi: 'Đặt ống nghiệm trên cân điện tử, nhỏ BaCl₂ và Na₂SO₄ tạo kết tủa trắng BaSO₄ và kiểm chứng tổng khối lượng được bảo toàn.', en: 'Weigh BaCl₂ and Na₂SO₄ on an electronic balance before and after precipitating white BaSO₄ to verify mass conservation.' },
      steps: {
        vi: [
          'Nhỏ dd BaCl₂ vào ống nghiệm (1) và dd Na₂SO₄ vào ống nghiệm (2), sau đó đặt cả 2 ống vào cốc thủy tinh 250 mL trên đĩa Cân điện tử và ghi nhận khối lượng.',
          'Nhấc ống (1) đưa sát miệng ống (2) → ống tự nghiêng để rót toàn bộ dung dịch sang ống (2), quan sát kết tủa trắng BaSO₄ xuất hiện.',
          'Đặt lại ống (1) vào cốc 250 mL trên cân → xác nhận tổng khối lượng trước và sau phản ứng hoàn toàn không đổi!'
        ],
        en: [
          'Add BaCl₂ to tube 1 and Na₂SO₄ to tube 2, place both tubes inside the 250 mL beaker on the balance, and record total mass.',
          'Lift tube 1 near the mouth of tube 2 → tube 1 tilts to pour its solution into tube 2, forming white BaSO₄ precipitate.',
          'Place empty tube 1 back into the 250 mL beaker on the balance → confirm total mass is strictly conserved!'
        ]
      },
      equations: ['BaCl₂ + Na₂SO₄ → BaSO₄↓ (trắng) + 2NaCl', 'm(BaCl₂) + m(Na₂SO₄) = m(BaSO₄) + m(NaCl)'],
      phenomena: { vi: ['Xuất hiện kết tủa trắng mịn BaSO₄ khi rót dung dịch từ ống này sang ống kia, nhưng chỉ số cân điện tử chứng minh tổng khối lượng trước và sau phản ứng hoàn toàn bằng nhau.'], en: ['White BaSO₄ precipitates on pouring one tube into the other while the balance confirms strictly identical total mass.'] },
      conclusion: { vi: 'Trong một phản ứng hóa học, tổng khối lượng của các chất sản phẩm bằng tổng khối lượng của các chất tham gia phản ứng.', en: 'Total mass of products equals total mass of reactants in a chemical reaction.' },
      safety: { vi: 'Muối BaCl₂ độc nếu nuốt phải, đóng nắp sau khi sử dụng.', en: 'Barium salts are toxic; recap bottle promptly.' },
      targetGoals: ['ppt_baso4', 'scale_weighed'],
      reagents: ['BaCl2', 'Na2SO4'],
      quickTools: ['scale', 'erlenmeyer', 'beaker', 'test_tube', 'dropper'],
      preset: {
        instruments: [{ type: 'scale', x: 185, y: 465 }],
        beakers: [{ x: 345, y: 465, kind: 'beaker', maxMl: 250, label: 'Đặt lên cân', tubes: [true, true] }],
        bottles: [{ chemId: 'BaCl2', x: 510, y: 465 }, { chemId: 'Na2SO4', x: 605, y: 465 }],
        tools: [{ type: 'dropper', x: 455, y: 245 }, { type: 'dropper', x: 525, y: 245 }]
      }
    },

    {
      id: 'k8_b7_rate_conc',
      topic: 'kinetics',
      grade: 'khtn8',
      lesson: 'Bài 7 (tr. 32)',
      badge: { vi: 'KHTN 8 · Bài 7', en: 'Sci 8 · L7' },
      thumbType: 'h2_metal_acid',
      title: { vi: 'Ảnh hưởng của nồng độ đến tốc độ phản ứng (Fe + HCl 0,1 M vs 1 M)', en: 'Effect of Concentration on Reaction Rate (Fe + 0.1M vs 1M HCl)' },
      shortTitle: { vi: 'Tốc độ: Ảnh hưởng nồng độ', en: 'Rate vs Concentration' },
      summary: { vi: 'Cho lượng bột sắt (Fe) như nhau vào HCl 0,1 M và HCl 1 M để so sánh rõ rệt tốc độ sủi bọt khí H₂.', en: 'Compare H₂ bubble evolution when equal iron powder reacts with 0.1 M vs 1 M HCl.' },
      steps: {
        vi: [
          'Nhỏ dd HCl 0,1 M vào ống (1) và dd HCl 1 M vào ống (2).',
          'Dùng thìa thủy tinh xúc lượng bột sắt (Fe) như nhau thả vào cả hai ống.',
          'Quan sát: ống chứa HCl 1 M sủi bọt khí H₂ mạnh và nhanh hơn hẳn ống HCl 0,1 M.'
        ],
        en: [
          'Add 0.1 M HCl into tube 1 and 1 M HCl into tube 2.',
          'Scoop equal amounts of iron powder into both tubes.',
          'Observe much faster H₂ bubbling in 1 M HCl than in 0.1 M HCl.'
        ]
      },
      equations: ['Fe + 2HCl → FeCl₂ + H₂↑', 'Nồng độ HCl tăng → tần suất va chạm tăng → tốc độ phản ứng tăng'],
      phenomena: { vi: ['Ống chứa HCl 1 M sủi bọt khí H₂ dày và nhanh gấp nhiều lần ống HCl 0,1 M.'], en: ['The 1 M HCl tube evolves H₂ bubbles markedly faster than the 0.1 M tube.'] },
      conclusion: { vi: 'Khi tăng nồng độ chất phản ứng, tốc độ phản ứng hóa học tăng lên.', en: 'Increasing reactant concentration increases the reaction rate.' },
      safety: { vi: 'Tránh để dung dịch acid HCl dính vào da.', en: 'Avoid skin contact with HCl.' },
      targetGoals: ['fe_acid'],
      reagents: ['Fe', 'HCl_01', 'HCl'],
      quickTools: ['stopwatch', 'test_tube', 'tube_rack', 'dropper', 'spatula'],
      preset: {
        racks: [{ x: 165, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: '0,1 M' }, { tubeLabel: '1 M' }] }],
        stopwatches: [{ x: 165, y: 155 }],
        bottles: [
          { chemId: 'HCl_01', x: 410, y: 465 },
          { chemId: 'HCl', x: 500, y: 465 },
          { chemId: 'Fe', x: 595, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 350, y: 245 }, { type: 'spatula', x: 425, y: 245 }]
      }
    },

    {
      id: 'k8_b7_rate_temp',
      topic: 'kinetics',
      grade: 'khtn8',
      lesson: 'Bài 7 (tr. 32)',
      badge: { vi: 'KHTN 8 · Bài 7', en: 'Sci 8 · L7' },
      thumbType: 'oxide_acid_heating',
      title: { vi: 'Ảnh hưởng của nhiệt độ đến tốc độ phản ứng (Viên C sủi trong nước lạnh vs nóng)', en: 'Effect of Temperature on Reaction Rate (Vitamin C in Cold vs Hot Water)' },
      shortTitle: { vi: 'Tốc độ: Ảnh hưởng nhiệt độ', en: 'Rate vs Temperature' },
      summary: { vi: 'Thả viên Vitamin C sủi vào nước lạnh (25°C) và nước nóng (72°C) để so sánh tốc độ sủi bọt và hòa tan.', en: 'Drop effervescent Vitamin C into cold water (25°C) vs hot water (72°C) to compare dissolution speed.' },
      steps: {
        vi: [
          'Quan sát 2 cốc thủy tinh 250 mL đã đựng sẵn nước lạnh (25°C) và nước nóng (70°C) có nhiệt kế hiển thị rõ nhiệt độ.',
          'Bấm Đồng hồ bấm giờ và dùng thìa thả đồng thời 1 viên Vitamin C sủi vào mỗi cốc.',
          'So sánh tốc độ sủi bọt khí CO₂ và thời gian tan hết: cốc nước nóng 70°C sủi dữ dội và tan nhanh gấp nhiều lần cốc nước lạnh!'
        ],
        en: [
          'Inspect the two 250 mL beakers containing cold water (25°C) and hot water (70°C) monitored by thermometers.',
          'Start the stopwatch and drop one effervescent Vitamin C tablet into each beaker.',
          'Compare CO₂ fizzing and dissolution time: the 70°C beaker reacts dramatically faster than 25°C!'
        ]
      },
      equations: ['Nhiệt độ tăng → động năng phân tử tăng → số va chạm hiệu quả tăng → tốc độ phản ứng tăng'],
      phenomena: { vi: ['Trong cốc nước nóng (70°C), viên C sủi sủi bọt khí CO₂ dữ dội và tan nhanh gấp 3–4 lần trong cốc nước lạnh (25°C).'], en: ['Vitamin C fizzes violently and dissolves 3–4× faster in 70°C water than at 25°C.'] },
      conclusion: { vi: 'Khi tăng nhiệt độ, tốc độ phản ứng hóa học tăng lên rõ rệt.', en: 'Raising temperature significantly accelerates reaction rate.' },
      safety: { vi: 'Cẩn thận khi thao tác gần cốc nước nóng 70°C.', en: 'Handle the hot 70°C water beaker carefully.' },
      targetGoals: ['vitc_fizz'],
      reagents: ['VitC', 'H2O'],
      quickTools: ['beaker', 'thermometer', 'stopwatch', 'spatula'],
      preset: {
        beakers: [
          { x: 165, y: 465, maxMl: 250, label: 'Lạnh 25°C', temp: 25, liquidVol: 62, reagents: { H2O: 12 }, liquidRGBA: [216, 240, 255, 0.26] },
          { x: 315, y: 465, maxMl: 250, label: 'Nóng 70°C', temp: 70, liquidVol: 62, reagents: { H2O: 12 }, liquidRGBA: [224, 242, 255, 0.24] }
        ],
        accessories: [
          { type: 'thermometer', x: 196, y: 430, readingTemp: 25 },
          { type: 'thermometer', x: 346, y: 430, readingTemp: 70 }
        ],
        stopwatches: [{ x: 240, y: 155 }],
        bottles: [{ chemId: 'VitC', x: 500, y: 465 }, { chemId: 'H2O', x: 595, y: 465 }],
        tools: [{ type: 'spatula', x: 445, y: 245 }]
      }
    },

    {
      id: 'k8_b7_rate_surface',
      topic: 'kinetics',
      grade: 'khtn8',
      lesson: 'Bài 7 (tr. 33)',
      badge: { vi: 'KHTN 8 · Bài 7', en: 'Sci 8 · L7' },
      thumbType: 'co2_prep_limewater',
      title: { vi: 'Ảnh hưởng của diện tích bề mặt (Đá vôi dạng bột vs dạng viên + HCl)', en: 'Effect of Surface Area (Powdered vs Marble Chips CaCO₃ + HCl)' },
      shortTitle: { vi: 'Tốc độ: Diện tích bề mặt', en: 'Rate vs Surface Area' },
      summary: { vi: 'So sánh tốc độ giải phóng khí CO₂ khi cho cùng lượng đá vôi dạng bột và đá vôi dạng viên phản ứng với HCl 0,1 M.', en: 'Compare CO₂ evolution rates between powdered CaCO₃ and marble chips in 0.1 M HCl.' },
      steps: {
        vi: [
          'Cho đá vôi dạng viên (CaCO₃) vào ống (1) và đá vôi dạng bột mịn (CaCO₃ bột) vào ống (2).',
          'Nhỏ lượng bằng nhau dung dịch HCl 0,1 M vào cả hai ống nghiệm.',
          'So sánh: ống chứa đá vôi dạng bột sủi bọt khí CO₂ mạnh và tan nhanh hơn rõ rệt.'
        ],
        en: [
          'Place marble chips in tube 1 and powdered CaCO₃ in tube 2.',
          'Add equal volumes of 0.1 M HCl to both tubes.',
          'Observe much faster CO₂ effervescence from the powdered CaCO₃.'
        ]
      },
      equations: ['CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑'],
      phenomena: { vi: ['Ống chứa đá vôi dạng bột sủi bọt khí CO₂ mãnh liệt hơn và tan nhanh hơn so với dạng viên.'], en: ['Powdered CaCO₃ bubbles far more briskly and dissolves faster than chips.'] },
      conclusion: { vi: 'Tăng diện tích bề mặt tiếp xúc của chất rắn làm tăng tốc độ phản ứng.', en: 'Increasing solid surface area accelerates reaction rate.' },
      safety: { vi: 'Không đứng quá sát miệng ống nghiệm khi đá vôi bột sủi bọt mạnh.', en: 'Stand clear when powdered carbonate fizzes briskly.' },
      targetGoals: ['caco3_hcl'],
      reagents: ['CaCO3', 'CaCO3_pwd', 'HCl_01'],
      quickTools: ['stopwatch', 'test_tube', 'tube_rack', 'dropper', 'spatula'],
      preset: {
        racks: [{ x: 160, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: 'Viên 1g' }, { tubeLabel: 'Bột 1g' }] }],
        stopwatches: [{ x: 160, y: 155 }],
        bottles: [
          { chemId: 'CaCO3', x: 395, y: 465 },
          { chemId: 'CaCO3_pwd', x: 490, y: 465 },
          { chemId: 'HCl_01', x: 585, y: 465 }
        ],
        tools: [{ type: 'spatula', x: 360, y: 245 }, { type: 'dropper', x: 430, y: 245 }]
      }
    },

    {
      id: 'k8_b7_rate_catalyst',
      topic: 'kinetics',
      grade: 'khtn8',
      lesson: 'Bài 7 (tr. 33)',
      badge: { vi: 'KHTN 8 · Bài 7', en: 'Sci 8 · L7' },
      thumbType: 'o2_kmno4',
      title: { vi: 'Ảnh hưởng của chất xúc tác đến tốc độ phản ứng (H₂O₂ + MnO₂)', en: 'Effect of Catalyst on Reaction Rate (H₂O₂ + MnO₂)' },
      shortTitle: { vi: 'Xúc tác MnO₂ phân hủy H₂O₂', en: 'Catalyst MnO₂ + H₂O₂' },
      summary: { vi: 'So sánh sự phân hủy H₂O₂ 3% khi không có xúc tác (rất chậm) và khi thêm một ít bột đen MnO₂ (sủi bọt khí O₂ cực mạnh).', en: 'Compare slow natural decomposition of 3% H₂O₂ with rapid O₂ bubbling upon adding black MnO₂ catalyst.' },
      steps: {
        vi: [
          'Dùng ống hút nhỏ dung dịch H₂O₂ 3% vào cả 2 ống nghiệm (1) đối chứng và (2) thí nghiệm.',
          'Dùng thìa thêm một ít bột đen MnO₂ vào ống (2) → bọt khí O₂ không màu sủi dữ dội kèm tỏa nhiệt nhẹ (~38°C), trong khi ống (1) hầu như không sủi bọt!',
          'Châm que đóm trên đèn cồn, lắc nhẹ tạo tàn đỏ rồi đưa vào miệng ống (2) → tàn đóm đỏ bùng cháy sáng xác nhận khí O₂ (còn bột MnO₂ không bị tiêu hao)!'
        ],
        en: [
          'Dispense 3% H₂O₂ into control tube 1 and test tube 2.',
          'Add a pinch of black MnO₂ to tube 2 → vigorous colorless O₂ bubbling with mild warming (~38°C), while tube 1 stays calm!',
          'Light the wooden splint over the spirit lamp, create a glowing ember, and hold it at tube 2 mouth → bursts into flame confirming O₂ (while MnO₂ remains unconsumed)!'
        ]
      },
      equations: ['2H₂O₂ —MnO₂→ 2H₂O + O₂↑ (không màu, làm bùng cháy tàn đóm đỏ)'],
      phenomena: { vi: ['Ống (1) hầu như không có hiện tượng; ống (2) sủi bọt khí O₂ không màu rất dữ dội, ống hơi ấm lên, làm bùng cháy que đóm còn tàn đỏ và bột MnO₂ vẫn còn nguyên dưới đáy.'], en: ['Tube 1 stays calm; Tube 2 evolves vigorous colorless O₂ bubbles with mild warming, re-ignites a glowing splint, and leaves black MnO₂ unconsumed.'] },
      conclusion: { vi: 'Chất xúc tác (MnO₂) làm tăng tốc độ phản ứng rất mạnh nhưng không bị tiêu hao sau phản ứng.', en: 'A catalyst dramatically speeds up a reaction without being consumed.' },
      safety: { vi: 'Chỉ lấy lượng nhỏ MnO₂ để tránh bọt trào miệng ống nghiệm.', en: 'Add only a small pinch of MnO₂ to prevent foaming over.' },
      targetGoals: ['h2o2_mno2', 'splint_reignite'],
      reagents: ['H2O2', 'MnO2'],
      quickTools: ['test_tube', 'tube_rack', 'glowing_splint', 'spirit_lamp', 'matchbox', 'dropper', 'spatula'],
      preset: {
        racks: [{ x: 115, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ tubeLabel: 'ĐC' }, { tubeLabel: '+MnO₂' }] }],
        spiritLamps: [{ x: 265, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 355, y: 465 }],
        splints: [{ x: 300, y: 295 }],
        bottles: [{ chemId: 'H2O2', x: 480, y: 465 }, { chemId: 'MnO2', x: 575, y: 465 }],
        tools: [{ type: 'dropper', x: 430, y: 235 }, { type: 'spatula', x: 505, y: 235 }]
      }
    },

    {
      id: 'k8_b8_hcl_props',
      topic: 'acid_base',
      grade: 'khtn8',
      lesson: 'Bài 8 (tr. 36)',
      badge: { vi: 'KHTN 8 · Bài 8', en: 'Sci 8 · L8' },
      thumbType: 'h2_metal_acid',
      title: { vi: 'Tính chất của dung dịch Hydrochloric acid (HCl + Quỳ tím, Fe, Zn)', en: 'Chemical Properties of Hydrochloric Acid (Litmus, Fe, Zn)' },
      shortTitle: { vi: 'Tính chất của Acid HCl', en: 'Properties of HCl' },
      summary: { vi: 'Thử tác dụng của dung dịch HCl 1 M với giấy quỳ tím (hóa đỏ đậm) và hai kim loại Fe, Zn (sủi bọt khí H₂).', en: 'Test 1 M HCl on purple litmus paper (turns deep red) and with Fe and Zn metals (evolves H₂).' },
      steps: {
        vi: [
          'Kéo một mẩu giấy quỳ tím đặt lên mặt kính đồng hồ và nhỏ 1–2 giọt dd HCl 1 M.',
          'Cho bột sắt (Fe) vào ống (1) và hạt Zn vào ống (2), sau đó nhỏ dd HCl vào cả hai ống.',
          'Quan sát sự đổi màu giấy quỳ và so sánh tốc độ thoát khí H₂ giữa Zn và Fe.'
        ],
        en: [
          'Place a litmus strip on the watch glass and add 1–2 drops of 1 M HCl.',
          'Add Fe powder to tube 1 and Zn granules to tube 2, then dispense HCl into both.',
          'Observe red litmus change and faster H₂ bubbling with Zn than Fe.'
        ]
      },
      equations: ['HCl làm quỳ tím hóa đỏ đậm', 'Zn + 2HCl → ZnCl₂ + H₂↑', 'Fe + 2HCl → FeCl₂ + H₂↑'],
      phenomena: { vi: ['Giấy quỳ tím chuyển đỏ đậm; cả Zn và Fe đều tan dần, sủi bọt khí H₂ không màu (Zn nhanh hơn Fe).'], en: ['Litmus turns deep crimson; both Zn and Fe dissolve with colorless H₂ bubbles (Zn faster than Fe).'] },
      conclusion: { vi: 'Dung dịch acid làm đổi màu quỳ tím thành đỏ và tác dụng với nhiều kim loại tạo muối và khí H₂.', en: 'Acids turn litmus red and react with active metals to produce salt and H₂ gas.' },
      safety: { vi: 'Đậy kín nút lọ HCl ngay sau khi dùng.', en: 'Recap the HCl bottle after use.' },
      targetGoals: ['ind_strong_acid', 'zn_acid', 'fe_acid'],
      reagents: ['LitmusBook', 'HCl', 'Zn', 'Fe'],
      quickTools: ['watch_glass', 'test_tube', 'tube_rack', 'dropper', 'spatula', 'forceps'],
      preset: {
        racks: [{ x: 115, y: 465, slots: 2, tubes: [true, true] }],
        watchGlasses: [{ x: 265, y: 460 }],
        bottles: [
          { chemId: 'LitmusBook', x: 265, y: 345 },
          { chemId: 'HCl', x: 415, y: 465 },
          { chemId: 'Zn', x: 500, y: 465 },
          { chemId: 'Fe', x: 585, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 365, y: 245 }, { type: 'spatula', x: 430, y: 245 }, { type: 'forceps', x: 495, y: 245 }]
      }
    },

    {
      id: 'k8_b9_base_props',
      topic: 'acid_base',
      grade: 'khtn8',
      lesson: 'Bài 9 (tr. 40)',
      badge: { vi: 'KHTN 8 · Bài 9', en: 'Sci 8 · L9' },
      thumbType: 'neutralization_titration',
      title: { vi: 'Tính chất hóa học của Base (NaOH + Quỳ tím, Phenolphthalein, HCl)', en: 'Chemical Properties of Bases (NaOH + Litmus, PP & HCl)' },
      shortTitle: { vi: 'Tính chất hóa học của Base', en: 'Properties of Bases' },
      summary: { vi: 'Thử NaOH với giấy quỳ tím (hóa xanh) và thực hiện phản ứng trung hòa NaOH + Phenolphthalein bằng dd HCl loãng đến mất màu.', en: 'Test NaOH on litmus (turns blue) and neutralize pink NaOH + phenolphthalein dropwise with HCl.' },
      steps: {
        vi: [
          'TN1: Đặt mẩu giấy quỳ tím lên mặt kính đồng hồ và nhỏ 1–2 giọt dd NaOH → quỳ hóa xanh lam.',
          'TN2: Cho dd NaOH vào ống nghiệm, nhỏ 1–2 giọt Phenolphthalein → dung dịch hóa hồng cánh sen.',
          'Nhỏ từ từ dd HCl vào ống nghiệm cho đến khi màu hồng nhạt dần và mất màu hoàn toàn.'
        ],
        en: [
          'Test 1: Drop NaOH onto litmus paper on the watch glass → turns blue.',
          'Test 2: Add NaOH + phenolphthalein to a tube → bright pink.',
          'Add HCl dropwise until the pink fades completely (neutralization).'
        ]
      },
      equations: ['NaOH làm quỳ tím hóa xanh, Phenolphthalein hóa hồng', 'NaOH + HCl → NaCl + H₂O'],
      phenomena: { vi: ['Quỳ tím hóa xanh lam; NaOH + PP có màu hồng cánh sen và mất màu hoàn toàn khi nhỏ đủ HCl.'], en: ['Litmus turns blue; pink NaOH + PP becomes colorless upon neutralization with HCl.'] },
      conclusion: { vi: 'Base tan (kiềm) làm đổi màu chất chỉ thị và tham gia phản ứng trung hòa với acid tạo muối và nước.', en: 'Alkalis change indicator colors and undergo neutralization with acids.' },
      safety: { vi: 'Dung dịch NaOH có tính ăn mòn, trơn tay — tránh tiếp xúc trực tiếp.', en: 'NaOH is caustic; avoid skin contact.' },
      targetGoals: ['ind_base', 'naoh_pp_pink', 'naoh_hcl_neutral'],
      reagents: ['LitmusBook', 'NaOH', 'Phenolphthalein', 'HCl'],
      quickTools: ['watch_glass', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 115, y: 465, slots: 2, tubes: [true, true] }],
        watchGlasses: [{ x: 265, y: 460 }],
        bottles: [
          { chemId: 'LitmusBook', x: 265, y: 345 },
          { chemId: 'NaOH', x: 410, y: 465 },
          { chemId: 'Phenolphthalein', x: 500, y: 465 },
          { chemId: 'HCl', x: 590, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 375, y: 245 }, { type: 'dropper', x: 435, y: 245 }]
      }
    },

    {
      id: 'k8_b9_ph_paper',
      topic: 'acid_base',
      grade: 'khtn8',
      lesson: 'Bài 9 (tr. 42)',
      badge: { vi: 'KHTN 8 · Bài 9', en: 'Sci 8 · L9' },
      thumbType: 'acid_base_indicators',
      title: { vi: 'Xác định pH của một số dung dịch thực tế bằng giấy pH', en: 'Determine pH of Everyday Liquids Using Universal pH Paper' },
      shortTitle: { vi: 'Đo pH bằng giấy chỉ thị pH', en: 'Universal pH Paper Test' },
      summary: { vi: 'Nhỏ các mẫu thực tế (nước chanh, giấm ăn, nước ngọt có gas, nước lọc, baking soda, nước rửa bát) lên giấy pH để so sánh màu.', en: 'Test lemon juice, vinegar, soda, water, baking soda, and dish soap on universal pH strips.' },
      steps: {
        vi: [
          'Kéo phần đầu của Tập giấy đo pH để đặt 3 mẩu giấy lên 3 mặt kính đồng hồ.',
          'Dùng ống hút nhỏ lần lượt nước chanh, nước lọc, nước rửa bát (hoặc giấm ăn, baking soda) lên từng mẩu giấy.',
          'Quan sát dải màu từ đỏ cam (acid) → xanh lục (trung tính) → xanh lam đậm (base).'
        ],
        en: [
          'Pull 3 universal pH strips onto the watch glasses.',
          'Apply drops of lemon juice, tap water, and dish soap (or vinegar/baking soda).',
          'Compare colors: orange-red (acid), green (neutral), blue-indigo (base).'
        ]
      },
      equations: ['Nước chanh / Giấm / Soda: pH < 7 (Acid)', 'Nước lọc: pH ≈ 7 (Trung tính)', 'Baking soda / Nước rửa bát: pH > 7 (Base)'],
      phenomena: { vi: ['Giấy pH đổi màu rõ rệt tương ứng từng khoảng pH thực tế của các mẫu đời sống.'], en: ['Universal pH paper displays distinct colors corresponding to each household liquid pH.'] },
      conclusion: { vi: 'Giấy pH vạn năng giúp ước lượng nhanh độ acid/base của nhiều dung dịch trong đời sống.', en: 'Universal pH paper rapidly classifies everyday solutions.' },
      safety: { vi: 'Dùng đầu ống hút sạch khi chuyển sang mẫu dung dịch khác.', en: 'Avoid cross-contaminating samples.' },
      targetGoals: ['ind_weak_acid', 'ind_base'],
      reagents: ['pHBook', 'LemonJuice', 'CH3COOH', 'SodaWater', 'TapWater', 'BakingSoda_aq', 'DishSoap'],
      quickTools: ['watch_glass', 'ph_chart', 'dropper'],
      preset: {
        watchGlasses: [{ x: 85, y: 460 }, { x: 175, y: 460 }, { x: 265, y: 460 }, { x: 355, y: 460 }],
        accessories: [{ type: 'ph_chart', x: 240, y: 318 }],
        bottles: [
          { chemId: 'pHBook', x: 95, y: 345 },
          { chemId: 'LemonJuice', x: 445, y: 465 },
          { chemId: 'CH3COOH', x: 510, y: 465 },
          { chemId: 'TapWater', x: 575, y: 465 },
          { chemId: 'DishSoap', x: 640, y: 465 },
          { chemId: 'SodaWater', x: 478, y: 345 },
          { chemId: 'BakingSoda_aq', x: 560, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 375, y: 245 }]
      }
    },

    {
      id: 'k8_b10_acid_oxide',
      topic: 'gas',
      grade: 'khtn8',
      lesson: 'Bài 10 (tr. 45)',
      badge: { vi: 'KHTN 8 · Bài 10', en: 'Sci 8 · L10' },
      thumbType: 'co2_prep_limewater',
      title: { vi: 'Tính chất hóa học của Oxide acid (Điều chế CO₂ dẫn vào nước vôi trong)', en: 'Chemical Properties of Acidic Oxides (CO₂ + Limewater)' },
      shortTitle: { vi: 'Oxide acid: CO₂ + Ca(OH)₂', en: 'Acidic Oxide CO₂' },
      summary: { vi: 'Điều chế khí CO₂ từ đá vôi CaCO₃ và HCl 0,1 M rồi cho tác dụng với nước vôi trong Ca(OH)₂ tạo kết tủa trắng CaCO₃.', en: 'Generate CO₂ from CaCO₃ + 0.1 M HCl and react it with limewater Ca(OH)₂ to precipitate white CaCO₃.' },
      steps: {
        vi: [
          'Ống nghiệm (1) kẹp nghiêng về bên phải trên giá sắt chứa 1 g đá vôi CaCO₃ (có thể kéo nút khớp kẹp để điều chỉnh độ nghiêng, cao/thấp và dài/ngắn). Ống (2) đựng dd nước vôi trong Ca(OH)₂.',
          'Chạm vào nút cao su, phần vòm hoặc nhánh thủy tinh của ống dẫn khí để kéo ra/vào ống nghiệm: mở nút cao su ở ống (1), nhỏ dd HCl 0,1 M vào đá vôi CaCO₃ rồi đậy kín nút và điều chỉnh đầu ống dẫn khí ngập vào dung dịch Ca(OH)₂ ở ống (2).',
          'Quan sát bọt khí CO₂ sủi trong ống (1), đi qua ống dẫn khí sục vào ống (2) làm nước vôi trong dần xuất hiện kết tủa trắng đục CaCO₃; tiếp tục sục CO₂ dư một thời gian thì kết tủa tan ra tạo dung dịch Ca(HCO₃)₂ trong suốt!'
        ],
        en: [
          'Tube 1 is clamped tilted right on the iron stand with 1 g CaCO₃ (adjust height, arm length, or swivel tilt angle as needed). Tube 2 holds clear Ca(OH)₂ limewater.',
          'Touch and drag the rubber stopper, arch, or glass outlet leg of the delivery tube to move it in and out of the test tubes: uncap Tube 1, add 0.1 M HCl with the dropper, reseal Tube 1, and immerse the delivery tube outlet into Tube 2.',
          'Watch CO₂ bubble into Tube 2: clear Ca(OH)₂ gradually turns milky white (CaCO₃↓), and after continued CO₂ bubbling the precipitate dissolves back into a clear Ca(HCO₃)₂ solution!'
        ]
      },
      equations: ['CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑', 'CO₂ + Ca(OH)₂ → CaCO₃↓ (trắng đục) + H₂O', 'CaCO₃ + CO₂ (dư) + H₂O → Ca(HCO₃)₂ (tan, trong suốt)'],
      phenomena: { vi: ['Đá vôi tan và sủi bọt khí CO₂ trong ống (1); khi đậy kín nút cao su, dòng khí CO₂ sục vào ống (2) làm dần xuất hiện kết tủa trắng đục CaCO₃, sau một thời gian sục CO₂ dư kết tủa tan dần tạo dung dịch trong suốt.'], en: ['CO₂ evolves in Tube 1; once sealed, CO₂ bubbles into Tube 2 gradually forming milky CaCO₃ precipitate, which later redissolves into a clear Ca(HCO₃)₂ solution.'] },
      conclusion: { vi: 'Oxide acid (như CO₂) tác dụng với dung dịch base tạo thành muối và nước.', en: 'Acidic oxides react with aqueous bases to form salt and water.' },
      safety: { vi: 'Đậy kín nút cao su có ống dẫn khí ngay sau khi nhỏ HCl vào ống (1).', en: 'Seal the single-hole rubber stopper snugly after adding HCl.' },
      targetGoals: ['caco3_hcl', 'co2_limewater'],
      reagents: ['CaCO3', 'HCl_01', 'CaOH2'],
      quickTools: ['iron_stand', 'delivery_tube', 'test_tube', 'tube_rack', 'dropper', 'spatula'],
      preset: {
        ironStands: [{ x: 108, y: 465, clampY: 315, armLength: 122, clampAngle: 0.08, hasTube: true, tubeSolid: 'CaCO3', tubeSolidAmt: 2, tubeLabel: '1g CaCO₃' }],
        racks: [{ x: 356, y: 465, slots: 2, tubes: [true, false], tubePresets: [{ liquidVol: 36, reagents: { CaOH2: 6 }, liquidRGBA: [235, 246, 254, 0.34] }] }],
        deliveryTubes: [{ connectStandIdx: 0, connectRackIdx: 0, connectRackSlot: 0 }],
        bottles: [
          { chemId: 'HCl_01', x: 485, y: 465 },
          { chemId: 'CaOH2', x: 560, y: 465 },
          { chemId: 'CaCO3', x: 635, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 465, y: 245 }, { type: 'spatula', x: 535, y: 245 }]
      }
    },

    {
      id: 'k8_b10_basic_oxide',
      topic: 'acid_base',
      grade: 'khtn8',
      lesson: 'Bài 10 (tr. 46)',
      badge: { vi: 'KHTN 8 · Bài 10', en: 'Sci 8 · L10' },
      thumbType: 'oxide_acid_heating',
      title: { vi: 'Tính chất hóa học của Oxide base (Bột CuO + H₂SO₄ loãng)', en: 'Chemical Properties of Basic Oxides (CuO + Dilute H₂SO₄)' },
      shortTitle: { vi: 'Oxide base: CuO + H₂SO₄', en: 'Basic Oxide CuO' },
      summary: { vi: 'Cho bột đen Copper(II) oxide (CuO) tác dụng với dung dịch H₂SO₄ loãng tạo thành dung dịch muối CuSO₄ màu xanh lam trong suốt.', en: 'React black CuO powder with dilute H₂SO₄ to form a clear sky-blue CuSO₄ solution.' },
      steps: {
        vi: [
          'Dùng thìa thủy tinh xúc bột CuO màu đen cho vào ống nghiệm, sau đó nhỏ dung dịch H₂SO₄ loãng → ở nhiệt độ thường chưa thấy hiện tượng gì.',
          'Mở nắp đèn cồn, quẹt diêm châm lửa đèn cồn và dùng kẹp gỗ kẹp ống nghiệm ở vị trí 1/3 từ miệng ống.',
          'Hơ đều rồi đun nóng nhẹ đáy ống nghiệm trên ngọn lửa đèn cồn → bột đen CuO bắt đầu tan dần và tạo dung dịch CuSO₄ màu xanh lam trong suốt!'
        ],
        en: [
          'Scoop black CuO powder into a test tube and add dilute H₂SO₄ → no visible reaction at room temperature.',
          'Uncap and light the spirit lamp with a matchstick, then clamp the tube at 1/3 height using the wooden clamp.',
          'Preheat gently and warm the tube over the spirit lamp flame → black CuO dissolves into a vivid sky-blue CuSO₄ solution!'
        ]
      },
      equations: ['CuO (đen) + H₂SO₄ (loãng) —t°→ CuSO₄ (xanh lam) + H₂O'],
      phenomena: { vi: ['Khi mới nhỏ H₂SO₄ ở nhiệt độ thường chưa có hiện tượng; khi đun nóng trên đèn cồn, bột đen CuO bắt đầu tan dần và dung dịch chuyển sang màu xanh lam đặc trưng của Cu²⁺.'], en: ['No reaction occurs at room temperature; upon warming over the spirit lamp, black CuO dissolves turning the liquid sky blue.'] },
      conclusion: { vi: 'Oxide base tác dụng với dung dịch acid (đun nhẹ) tạo thành muối và nước.', en: 'Basic oxides react with warm acids to yield salt and water.' },
      safety: { vi: 'Nhớ hơ đều ống nghiệm qua ngọn lửa đèn cồn trước khi đun tập trung để tránh nứt vỡ thủy tinh.', en: 'Preheat the tube evenly across the flame before steady heating.' },
      targetGoals: ['cuo_heat_acid'],
      reagents: ['CuO', 'H2SO4'],
      quickTools: ['test_tube', 'tube_rack', 'wooden_clamp', 'spirit_lamp', 'matchbox', 'dropper', 'spatula'],
      preset: {
        racks: [{ x: 115, y: 465, slots: 2, tubes: [true, true] }],
        spiritLamps: [{ x: 275, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 380, y: 465 }],
        bottles: [{ chemId: 'CuO', x: 515, y: 465 }, { chemId: 'H2SO4', x: 605, y: 465 }],
        tools: [{ type: 'wooden_clamp', x: 245, y: 265 }, { type: 'spatula', x: 465, y: 245 }, { type: 'dropper', x: 535, y: 245 }]
      }
    },

    {
      id: 'k8_b11_salt_props',
      topic: 'acid_base',
      grade: 'khtn8',
      lesson: 'Bài 11 (tr. 50)',
      badge: { vi: 'KHTN 8 · Bài 11', en: 'Sci 8 · L11' },
      thumbType: 'salt_double_displacement',
      title: { vi: 'Tính chất hóa học của Muối (Fe+CuSO₄, BaCl₂+H₂SO₄/Na₂SO₄, CuSO₄+NaOH)', en: 'Chemical Properties of Salts (Displacement & Precipitation)' },
      shortTitle: { vi: 'Tính chất hóa học của Muối', en: 'Properties of Salts' },
      summary: { vi: 'Thực hiện đồng thời 4 phản ứng đặc trưng của muối với kim loại (Fe+CuSO₄), acid (BaCl₂+H₂SO₄), muối khác (BaCl₂+Na₂SO₄) và base (CuSO₄+NaOH).', en: 'Run 4 signature salt reactions with a metal, an acid, another salt, and a base.' },
      steps: {
        vi: [
          'Ống (1): Nhỏ dd CuSO₄ rồi dùng cái Panh (kẹp gắp) gắp 1 đinh sắt từ lọ thả vào ống → lớp đồng đỏ bám dần trên đinh sắt, màu xanh lam nhạt dần.',
          'Ống (2): Trộn dd BaCl₂ + dd H₂SO₄ loãng → kết tủa trắng mịn BaSO₄.',
          'Ống (3): Trộn dd BaCl₂ + dd Na₂SO₄ → kết tủa trắng BaSO₄; Ống (4): Trộn CuSO₄ + NaOH → kết tủa keo xanh lam Cu(OH)₂.'
        ],
        en: [
          'Tube 1: Add CuSO₄ then use the forceps to pick an iron nail from the jar and drop it in → red copper plates onto the nail.',
          'Tube 2: Mix BaCl₂ + H₂SO₄ → fine white BaSO₄ precipitate.',
          'Tube 3: Mix BaCl₂ + Na₂SO₄ → white BaSO₄; Tube 4: Mix CuSO₄ + NaOH → sky-blue Cu(OH)₂ precipitate.'
        ]
      },
      equations: [
        'Fe + CuSO₄ → FeSO₄ + Cu↓',
        'BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl',
        'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl',
        'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄'
      ],
      phenomena: { vi: ['Ống (1) có đồng đỏ bám đều trên đinh sắt; ống (2) và (3) tạo đám kết tủa trắng BaSO₄ lắng dần; ống (4) tạo kết tủa keo xanh lam Cu(OH)₂ đẹp mắt.'], en: ['Red copper coats the iron nail in tube 1; white BaSO₄ settles in tubes 2 & 3; gelatinous blue Cu(OH)₂ precipitates in tube 4.'] },
      conclusion: { vi: 'Dung dịch muối có thể tác dụng với kim loại, acid, base và muối khác khi thỏa mãn điều kiện phản ứng.', en: 'Aqueous salts react with active metals, acids, bases, and other salts when precipitation or displacement is favored.' },
      safety: { vi: 'Đậy nắp kín các lọ hóa chất sau khi hoàn thành 4 ống nghiệm.', en: 'Recap all reagent bottles after testing.' },
      targetGoals: ['fe_cuso4', 'ppt_baso4', 'ppt_cuoh2'],
      reagents: ['Fe_nail', 'CuSO4', 'BaCl2', 'H2SO4', 'Na2SO4', 'NaOH'],
      quickTools: ['test_tube', 'tube_rack', 'forceps', 'dropper'],
      preset: {
        racks: [
          { x: 100, y: 465, slots: 2, tubes: [true, true] },
          { x: 250, y: 465, slots: 2, tubes: [true, true] }
        ],
        bottles: [
          { chemId: 'Fe_nail', x: 375, y: 465 },
          { chemId: 'CuSO4', x: 440, y: 465 },
          { chemId: 'BaCl2', x: 505, y: 465 },
          { chemId: 'H2SO4', x: 570, y: 465 },
          { chemId: 'Na2SO4', x: 635, y: 465 },
          { chemId: 'NaOH', x: 570, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 340, y: 245 }, { type: 'forceps', x: 410, y: 245 }]
      }
    }
  ];

  NS.EXP_KHTN8 = EXP_KHTN8;
})(window);
