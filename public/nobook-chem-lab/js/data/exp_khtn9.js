/* ==========================================================================
   ChemLab Studio 2.5D — KHTN 9 (Phân môn Hóa học — Kết nối tri thức)
   Đầy đủ 16 thí nghiệm SGK (Bài 1, 18, 19, 23, 24, 26, 27, 29, 30, 31)
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});

  const EXP_KHTN9 = [
    {
      id: 'k9_b1_lab_practice',
      topic: 'acid_base',
      grade: 'khtn9',
      lesson: 'Bài 1 (tr. 9)',
      badge: { vi: 'KHTN 9 · Bài 1', en: 'Sci 9 · L1' },
      thumbType: 'acid_base_indicators',
      title: { vi: 'Thực hành sử dụng hóa chất, dụng cụ & chứng minh tính chất acid – base', en: 'Lab Practice: Safe Apparatus Handling & Acid–Base Verification' },
      shortTitle: { vi: 'Thực hành dụng cụ & hóa chất', en: 'Safe Lab Practice' },
      summary: { vi: 'Lựa chọn dụng cụ và hóa chất phù hợp để chứng minh tính chất hóa học chung của acid (HCl) và base (NaOH) đúng quy tắc an toàn.', en: 'Select proper glassware and reagents to verify general acid/base properties safely.' },
      steps: {
        vi: [
          'Đọc kỹ nhãn hóa chất trước khi mở nút; rút giấy quỳ tím đặt lên mặt kính đồng hồ để thử HCl và NaOH.',
          'Dùng thìa thủy tinh lấy Zn cho vào ống nghiệm và nhỏ HCl bằng ống hút nhỏ giọt (1 lần hút = 1/6 ống).',
          'Đậy kín nút lọ hóa chất sau khi hoàn thành thao tác.'
        ],
        en: [
          'Verify bottle labels; test HCl and NaOH on purple litmus strips placed on watch glasses.',
          'Use the spatula to add Zn and dropper to dispense HCl into a test tube.',
          'Recap all reagent bottles promptly after use.'
        ]
      },
      equations: ['HCl làm quỳ đỏ; Zn + 2HCl → ZnCl₂ + H₂↑', 'NaOH làm quỳ xanh; NaOH + HCl → NaCl + H₂O'],
      phenomena: { vi: ['Thao tác chuẩn xác: quỳ hóa đỏ với HCl, hóa xanh với NaOH; Zn tan sủi bọt khí H₂.'], en: ['Litmus turns red in HCl and blue in NaOH; Zn evolves H₂ gas.'] },
      conclusion: { vi: 'Tuân thủ đúng quy trình sử dụng dụng cụ và quy tắc an toàn giúp thí nghiệm chính xác và an toàn.', en: 'Proper glassware technique ensures safe, reproducible lab results.' },
      safety: { vi: 'Luôn đọc nhãn, đậy nút lọ ngay sau khi lấy và không dùng chung ống hút.', en: 'Check labels, recap stoppers, and avoid cross-contamination.' },
      targetGoals: ['ind_strong_acid', 'ind_base', 'zn_acid'],
      reagents: ['LitmusBook', 'HCl', 'NaOH', 'Zn'],
      quickTools: ['grad_cylinder', 'beaker', 'test_tube', 'tube_rack', 'watch_glass', 'dropper', 'spatula', 'forceps'],
      preset: {
        racks: [{ x: 115, y: 465, slots: 2, tubes: [true, true] }],
        watchGlasses: [{ x: 255, y: 460 }],
        beakers: [{ x: 335, y: 465, kind: 'grad_cylinder', maxMl: 100 }],
        bottles: [
          { chemId: 'LitmusBook', x: 255, y: 345 },
          { chemId: 'HCl', x: 430, y: 465 },
          { chemId: 'NaOH', x: 515, y: 465 },
          { chemId: 'Zn', x: 600, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 375, y: 245 }, { type: 'spatula', x: 440, y: 245 }, { type: 'forceps', x: 505, y: 245 }]
      }
    },

    {
      id: 'k9_b18_na_cl2',
      topic: 'metal',
      grade: 'khtn9',
      lesson: 'Bài 18 (tr. 89)',
      badge: { vi: 'KHTN 9 · Bài 18', en: 'Sci 9 · L18' },
      thumbType: 'cl2_combustion',
      title: { vi: 'Thí nghiệm Natri (Sodium) tác dụng với khí Chlorine (Cl₂)', en: 'Sodium Metal Reacting with Chlorine Gas (Cl₂)' },
      shortTitle: { vi: 'Natri (Na) + Khí Cl₂', en: 'Sodium + Cl₂ Gas' },
      summary: { vi: 'Dùng muỗng inox đốt nóng chảy mẩu kim loại Na trên đèn cồn rồi đưa nhanh vào bình tam giác đựng khí Cl₂ màu vàng lục → Na cháy sáng rực tạo khói trắng muối ăn NaCl.', en: 'Heat sodium metal in a stainless combustion spoon over a spirit lamp and lower into a yellow-green Cl₂ Erlenmeyer flask to watch intense combustion forming white NaCl smoke.' },
      steps: {
        vi: [
          'Mở nắp đèn cồn, quẹt diêm châm lửa đèn cồn.',
          'Hơ nóng muỗng inox đốt hóa chất chứa mẩu Na trên ngọn lửa đèn cồn cho đến khi Na nóng chảy sáng (có thể lấy thêm Na từ lọ khi cần).',
          'Mở nắp bình tam giác đựng khí Cl₂ màu vàng lục và đưa nhanh muỗng inox vào trong bình → Na cháy sáng chói tạo khói trắng dày NaCl.'
        ],
        en: [
          'Uncap and light the spirit lamp using the matchbox.',
          'Heat the stainless combustion spoon holding Na over the spirit lamp flame until molten.',
          'Uncover the yellow-green Cl₂ Erlenmeyer flask and lower the hot spoon inside to watch brilliant combustion and thick white NaCl smoke.'
        ]
      },
      equations: ['2Na + Cl₂ (vàng lục) —t°→ 2NaCl (rắn trắng)'],
      phenomena: { vi: ['Na cháy sáng chói trong bình tam giác đựng khí Cl₂ vàng lục, sinh ra làn khói trắng dày là các tinh thể muối ăn NaCl lắng bám dưới đáy và thành bình.'], en: ['Sodium burns brilliantly in the yellow-green Cl₂ Erlenmeyer flask producing dense white NaCl smoke and white salt crystals.'] },
      conclusion: { vi: 'Kim loại kiềm tác dụng mãnh liệt với phi kim chlorine tạo thành muối chloride.', en: 'Alkali metals react vigorously with chlorine to form ionic chloride salts.' },
      safety: { vi: 'Khí Cl₂ rất độc — chỉ mở nắp bình tam giác trong giây lát khi đưa muỗng đốt vào và đậy lại ngay.', en: 'Chlorine gas is toxic; keep the flask covered except during insertion.' },
      targetGoals: ['na_cl2_burn'],
      reagents: ['Na'],
      quickTools: ['cl2_jar', 'combustion_spoon', 'spirit_lamp', 'matchbox', 'forceps', 'filter_paper'],
      preset: {
        spiritLamps: [{ x: 185, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 90, y: 465 }],
        gasJars: [{ x: 455, y: 465, gasType: 'Cl2', shape: 'erlenmeyer', hasWaterCushion: false, hasSandCushion: true }],
        combustionSpoons: [{ x: 325, y: 290, metal: 'Na' }],
        accessories: [{ type: 'filter_paper', x: 300, y: 465 }],
        bottles: [{ chemId: 'Na', x: 610, y: 465 }],
        tools: [{ type: 'forceps', x: 530, y: 250 }]
      }
    },

    {
      id: 'k9_b18_fe_cl2',
      topic: 'metal',
      grade: 'khtn9',
      lesson: 'Bài 18 (tr. 89)',
      badge: { vi: 'KHTN 9 · Bài 18', en: 'Sci 9 · L18' },
      thumbType: 'cl2_combustion',
      title: { vi: 'Thí nghiệm Sắt (Fe) tác dụng với khí Chlorine (Cl₂)', en: 'Iron Wire Burning in Chlorine Gas (Cl₂)' },
      shortTitle: { vi: 'Sắt (Fe) + Khí Cl₂', en: 'Iron + Cl₂ Gas' },
      summary: { vi: 'Nung đỏ đầu dây sắt lò xo trên đèn cồn rồi đưa nhanh vào bình tam giác chứa khí Cl₂ vàng lục → dây sắt ngắn dần, bắn ra tia lửa trong bình và tạo khói nâu đỏ FeCl₃.', en: 'Heat coiled iron wire red-hot and lower into a yellow-green Cl₂ Erlenmeyer flask to observe the wire shortening with sparks and dense reddish-brown FeCl₃ fumes.' },
      steps: {
        vi: [
          'Mở nắp đèn cồn, quẹt diêm châm lửa đèn cồn.',
          'Đưa đầu dây sắt lò xo vào ngọn lửa đèn cồn cho đến khi nóng đỏ.',
          'Mở nắp kính bình tam giác khí Cl₂ và đưa nhanh dây sắt nóng đỏ vào bình → dây sắt cháy sáng ngắn dần, bắn tia lửa trong bình và tạo khói nâu đỏ FeCl₃.'
        ],
        en: [
          'Light the spirit lamp.',
          'Heat the coiled iron wire tip until glowing red-hot.',
          'Open the Cl₂ Erlenmeyer flask and lower the hot iron wire inside → the coil shortens with sparks contained inside the flask and thick reddish-brown FeCl₃ smoke.'
        ]
      },
      equations: ['2Fe + 3Cl₂ —t°→ 2FeCl₃ (khói màu nâu đỏ)'],
      phenomena: { vi: ['Dây sắt lò xo cháy sáng và ngắn dần trong bình tam giác khí Cl₂ vàng lục, bắn ra các tia lửa sáng trong lòng bình và tạo làn khói màu nâu đỏ đặc trưng của muối iron(III) chloride (FeCl₃).'], en: ['Heated coiled iron burns and shortens inside the Cl₂ Erlenmeyer flask, showering sparks inside the glass walls and filling the flask with dense reddish-brown FeCl₃ smoke.'] },
      conclusion: { vi: 'Chlorine có tính oxi hóa rất mạnh, oxi hóa sắt lên số oxi hóa +3 tạo muối FeCl₃.', en: 'Chlorine strongly oxidizes iron directly to iron(III) chloride (FeCl₃).' },
      safety: { vi: 'Khí Cl₂ độc; cần đậy nắp kính bình tam giác lại ngay sau khi quan sát hiện tượng.', en: 'Replace the glass lid promptly after observation.' },
      targetGoals: ['fe_cl2_burn'],
      reagents: ['Fe'],
      quickTools: ['cl2_jar', 'iron_wire', 'spirit_lamp', 'matchbox', 'wash_bottle'],
      preset: {
        spiritLamps: [{ x: 185, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 90, y: 465 }],
        gasJars: [{ x: 455, y: 465, gasType: 'Cl2', shape: 'erlenmeyer', hasWaterCushion: false, hasSandCushion: true }],
        ironWires: [{ x: 325, y: 290, metal: 'Fe', style: 'coil' }],
        accessories: [{ type: 'wash_bottle', x: 605, y: 465 }]
      }
    },

    {
      id: 'k9_b19_metal_water',
      topic: 'metal',
      grade: 'khtn9',
      lesson: 'Bài 19 (tr. 92)',
      badge: { vi: 'KHTN 9 · Bài 19', en: 'Sci 9 · L19' },
      thumbType: 'na_water_phenolphthalein',
      title: { vi: 'Khảo sát phản ứng của kim loại Na, Fe, Cu với nước', en: 'Reactivity of Na, Fe, and Cu Metals with Water' },
      shortTitle: { vi: 'Na, Fe, Cu + Nước (H₂O)', en: 'Na, Fe, Cu + Water' },
      summary: { vi: 'Thả mẩu Na vào chậu nước lạnh (phản ứng mãnh liệt, hồng với PP) và thả Fe, Cu vào 2 ống nghiệm chứa nước (không phản ứng ở nhiệt độ thường).', en: 'Drop Na into cold water (vigorous reaction) vs Fe and Cu in water tubes (unreactive at room temperature).' },
      steps: {
        vi: [
          'Nhỏ vài giọt Phenolphthalein vào chậu nước lạnh; dùng thìa/kẹp gắp mẩu Na thả vào chậu nước → Na chạy tròn sủi khí H₂ và nước hóa hồng.',
          'Nhỏ nước vào 2 ống nghiệm trên giá rồi cho mảnh Fe vào ống (1) và mảnh Cu vào ống (2).',
          'So sánh: Na phản ứng mãnh liệt với nước, còn Fe và Cu không phản ứng với nước ở điều kiện thường.'
        ],
        en: [
          'Add phenolphthalein and drop a small piece of Na into the water trough.',
          'Place Fe and Cu into two water-filled test tubes on the rack.',
          'Compare: Na reacts vigorously with water, whereas Fe and Cu do not.'
        ]
      },
      equations: ['2Na + 2H₂O → 2NaOH + H₂↑', 'Fe, Cu + H₂O (thường) → Không phản ứng'],
      phenomena: { vi: ['Na nổi, nóng chảy chạy nhanh trên mặt nước, sủi khí H₂ mạnh và làm hồng Phenolphthalein; Fe và Cu chìm yên không có bọt khí.'], en: ['Na melts, darts, bubbles H₂, and turns phenolphthalein pink; Fe and Cu show zero reaction.'] },
      conclusion: { vi: 'Natri hoạt động hóa học mạnh hơn nhiều so với sắt và đồng.', en: 'Sodium is far more reactive than iron and copper.' },
      safety: { vi: 'Chỉ lấy mẩu Na nhỏ bằng hạt đậu, dùng kẹp gắp hoặc thìa.', en: 'Use only a pea-sized Na piece with forceps or spatula.' },
      targetGoals: ['na_water', 'na_water_pink'],
      reagents: ['Na', 'Fe', 'Cu', 'H2O', 'Phenolphthalein'],
      quickTools: ['cold_trough', 'test_tube', 'tube_rack', 'forceps', 'filter_paper', 'dropper'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 270, y: 465, mode: 'cold', temp: 25 }],
        accessories: [{ type: 'filter_paper', x: 405, y: 465 }],
        bottles: [
          { chemId: 'Na', x: 485, y: 465 },
          { chemId: 'Fe', x: 555, y: 465 },
          { chemId: 'Cu', x: 625, y: 465 },
          { chemId: 'Phenolphthalein', x: 515, y: 345 },
          { chemId: 'H2O', x: 590, y: 345 }
        ],
        tools: [{ type: 'forceps', x: 350, y: 245 }, { type: 'dropper', x: 420, y: 245 }]
      }
    },

    {
      id: 'k9_b19_fe_cu_acid',
      topic: 'metal',
      grade: 'khtn9',
      lesson: 'Bài 19 (tr. 92)',
      badge: { vi: 'KHTN 9 · Bài 19', en: 'Sci 9 · L19' },
      thumbType: 'h2_metal_acid',
      title: { vi: 'Khảo sát phản ứng của kim loại Fe, Cu với dung dịch acid HCl', en: 'Reactivity Comparison of Fe and Cu with Dilute HCl' },
      shortTitle: { vi: 'So sánh Fe, Cu + HCl', en: 'Fe vs Cu in HCl' },
      summary: { vi: 'Cho đinh sắt (Fe) và mảnh đồng (Cu) vào 2 ống nghiệm chứa HCl loãng cùng nồng độ để xác định vị trí của Fe, H và Cu trong dãy hoạt động.', en: 'Place Fe and Cu into identical dilute HCl solutions to establish Fe > (H) > Cu.' },
      steps: {
        vi: [
          'Nhỏ lượng bằng nhau dung dịch HCl 1 M vào hai ống nghiệm (1) và (2).',
          'Dùng thìa thủy tinh thả Fe vào ống (1) và Cu vào ống (2).',
          'Quan sát: Fe sủi bọt khí H₂ không màu và dung dịch chuyển lục nhạt; Cu hoàn toàn không phản ứng.'
        ],
        en: [
          'Dispense equal volumes of 1 M HCl into tubes 1 and 2.',
          'Add Fe to tube 1 and Cu to tube 2.',
          'Observe H₂ bubbles and pale-green FeCl₂ in tube 1, and zero reaction in tube 2.'
        ]
      },
      equations: ['Fe + 2HCl → FeCl₂ + H₂↑', 'Cu + HCl → Không phản ứng'],
      phenomena: { vi: ['Ống Fe có bọt khí H₂ không màu thoát ra đều đặn; ống Cu hoàn toàn không có bọt khí.'], en: ['Iron evolves steady colorless H₂ bubbles; copper remains completely unreactive.'] },
      conclusion: { vi: 'Sắt đứng trước Hydrogen và hoạt động hóa học mạnh hơn đồng: Fe > (H) > Cu.', en: 'Iron lies above hydrogen and is more reactive than copper.' },
      safety: { vi: 'Đậy nút lọ HCl sau khi lấy hóa chất.', en: 'Recap HCl bottle after use.' },
      targetGoals: ['fe_acid'],
      reagents: ['Fe_nail', 'Cu', 'HCl'],
      quickTools: ['test_tube', 'tube_rack', 'dropper', 'forceps'],
      preset: {
        racks: [{ x: 165, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [{ chemId: 'Fe_nail', x: 405, y: 465 }, { chemId: 'Cu', x: 495, y: 465 }, { chemId: 'HCl', x: 585, y: 465 }],
        tools: [{ type: 'dropper', x: 350, y: 245 }, { type: 'forceps', x: 425, y: 245 }]
      }
    },

    {
      id: 'k9_b19_cu_agno3',
      topic: 'metal',
      grade: 'khtn9',
      lesson: 'Bài 19 (tr. 93)',
      badge: { vi: 'KHTN 9 · Bài 19', en: 'Sci 9 · L19' },
      thumbType: 'metal_salt_displacement',
      title: { vi: 'So sánh mức độ hoạt động hóa học của kim loại Ag và Cu (Cu + AgNO₃)', en: 'Compare Cu and Ag Reactivity (Copper in AgNO₃ Solution)' },
      shortTitle: { vi: 'Đẩy kim loại: Cu + AgNO₃', en: 'Cu + AgNO₃ Displacement' },
      summary: { vi: 'Ngâm đồng vào dung dịch AgNO₃ 2% không màu → tinh thể bạc trắng sáng bám lên đồng và dung dịch chuyển sang xanh lam Cu(NO₃)₂.', en: 'Immerse copper in colorless AgNO₃ to watch silvery Ag crystals coat Cu as the solution turns sky blue.' },
      steps: {
        vi: [
          'Mở nút lọ AgNO₃ (lọ nâu) và dùng ống hút nhỏ dung dịch AgNO₃ vào ống nghiệm.',
          'Dùng thìa thủy tinh hoặc panh thả mảnh đồng Cu vào ống nghiệm chứa AgNO₃.',
          'Quan sát lớp tinh thể bạc trắng bám lên bề mặt đồng và dung dịch dần chuyển sang màu xanh lam.'
        ],
        en: [
          'Dispense colorless AgNO₃ solution into a test tube.',
          'Add copper metal using the spatula or forceps.',
          'Watch bright silver crystals deposit on copper while the solution turns sky blue.'
        ]
      },
      equations: ['Cu + 2AgNO₃ (không màu) → Cu(NO₃)₂ (xanh lam) + 2Ag↓ (trắng bạc)'],
      phenomena: { vi: ['Có lớp kim loại màu trắng bạc bám trên mảnh đồng; dung dịch từ không màu chuyển dần sang xanh lam.'], en: ['Silvery Ag coats the copper and the solution progressively turns sky blue.'] },
      conclusion: { vi: 'Đồng đẩy được bạc ra khỏi dung dịch muối → Đồng hoạt động hóa học mạnh hơn Bạc (Cu > Ag).', en: 'Copper displaces silver from solution, proving Cu > Ag.' },
      safety: { vi: 'Tránh để AgNO₃ dính vào tay vì dễ tạo vết đen trên da.', en: 'Avoid skin contact with AgNO₃.' },
      targetGoals: ['cu_agno3'],
      reagents: ['Cu_wire', 'AgNO3'],
      quickTools: ['test_tube', 'tube_rack', 'dropper', 'forceps'],
      preset: {
        racks: [{ x: 175, y: 465, slots: 2, tubes: [true, true] }],
        bottles: [{ chemId: 'AgNO3', x: 435, y: 465 }, { chemId: 'Cu_wire', x: 545, y: 465 }],
        tools: [{ type: 'dropper', x: 365, y: 245 }, { type: 'forceps', x: 440, y: 245 }]
      }
    },

    {
      id: 'k9_b23_butane_burn',
      topic: 'organic',
      grade: 'khtn9',
      lesson: 'Bài 23 (tr. 109)',
      badge: { vi: 'KHTN 9 · Bài 23', en: 'Sci 9 · L23' },
      thumbType: 'co2_prep_limewater',
      title: { vi: 'Tìm hiểu về phản ứng cháy của Alkane (Butane) & nhận biết sản phẩm CO₂', en: 'Combustion of Butane Alkane & CO₂ Product Verification' },
      shortTitle: { vi: 'Phản ứng cháy của Butane', en: 'Butane Combustion' },
      summary: { vi: 'Đốt bật lửa gas (butane) đưa dưới miệng bình tam giác khô úp ngược → hơi nước ngưng tụ mờ thành bình → lật xuôi bình, rót nước vôi trong Ca(OH)₂ và lắc đều → trắng đục CaCO₃↓.', en: 'Burn a butane lighter under an inverted dry Erlenmeyer flask to observe water condensation, then flip upright, add limewater Ca(OH)₂, and shake for milky CaCO₃↓.' },
      steps: {
        vi: [
          'Nhấn cò Bật lửa gas (Butane) và đưa ngọn lửa vào ngay dưới miệng Bình tam giác khô đang úp ngược → quan sát hơi nước ngưng tụ mờ thành trong bình.',
          'Nhấn nút "Lật ngửa" dưới bình tam giác để quay xuôi bình lên bàn.',
          'Nhỏ nước vôi trong Ca(OH)₂ vào bình và nhấn "Lắc bình" → nước vôi trong chuyển trắng đục CaCO₃↓ chứng tỏ sản phẩm cháy có CO₂!'
        ],
        en: [
          'Click the Butane Lighter trigger and hold the flame below the inverted dry Erlenmeyer flask → watch water mist condense on the inner wall.',
          'Click "Flip" under the flask to turn it upright.',
          'Add clear limewater Ca(OH)₂ and click "Shake" → limewater turns milky white (CaCO₃↓), proving CO₂ formation!'
        ]
      },
      equations: ['2C₄H₁₀ + 13O₂ —t°→ 8CO₂ + 10H₂O', 'CO₂ + Ca(OH)₂ → CaCO₃↓ (trắng đục) + H₂O'],
      phenomena: { vi: ['Ngọn lửa butane làm mờ hơi nước (H₂O) trên thành bình khô úp ngược; sau khi lật xuôi, nhỏ Ca(OH)₂ và lắc đều xuất hiện kết tủa trắng đục CaCO₃.'], en: ['Burning butane condenses water droplets inside the dry inverted flask; adding Ca(OH)₂ and shaking produces milky white CaCO₃.'] },
      conclusion: { vi: 'Đốt cháy hoàn toàn alkane thu được khí CO₂ và hơi nước H₂O, tỏa nhiều nhiệt (dùng làm nhiên liệu).', en: 'Complete alkane combustion produces CO₂ and H₂O exothermically.' },
      safety: { vi: 'Tắt bật lửa gas ngay sau khi quan sát hơi nước ngưng tụ trước khi lật bình.', en: 'Extinguish the butane lighter before flipping the flask.' },
      targetGoals: ['butane_h2o_condense', 'co2_limewater'],
      reagents: ['CaOH2'],
      quickTools: ['butane_lighter', 'co2_jar', 'dropper'],
      preset: {
        butaneLighters: [{ x: 255, y: 455 }],
        gasJars: [{ x: 350, y: 385, gasType: 'CO2', shape: 'erlenmeyer', inverted: true, emptyInitially: true, hasWaterCushion: false }],
        bottles: [{ chemId: 'CaOH2', x: 565, y: 465 }],
        tools: [{ type: 'dropper', x: 485, y: 245 }]
      }
    },

    {
      id: 'k9_b24_ethylene',
      topic: 'organic',
      grade: 'khtn9',
      lesson: 'Bài 24 (tr. 112)',
      badge: { vi: 'KHTN 9 · Bài 24', en: 'Sci 9 · L24' },
      thumbType: 'ethylene_rig',
      embeddedUrl: 'embedded/ethylene-lab/index.html?v=20261214a',
      title: { vi: 'Điều chế và thử tính chất của Ethylene (Bình cầu 170°C, rửa khí NaOH, Br₂ & Đốt cháy)', en: 'Preparation & Properties of Ethylene (170°C Flask, NaOH Scrubber, Br₂ & Combustion)' },
      shortTitle: { vi: 'Điều chế & thử Ethylene (C₂H₄)', en: 'Ethylene Lab (C₂H₄)' },
      summary: { vi: 'Đun nóng hỗn hợp Ethanol + H₂SO₄ đặc tới 170°C bằng bếp điện, dẫn khí C₂H₄ qua bình rửa khí NaOH (loại tạp chất SO₂, CO₂), làm mất màu nước Br₂ vàng cam và đốt cháy ở đầu ống vuốt nhọn.', en: 'Heat ethanol + conc. H₂SO₄ to 170°C on an electric heater, scrub C₂H₄ through NaOH to remove SO₂/CO₂, decolorize Br₂ water, and burn ethylene at a tapered glass nozzle.' },
      steps: {
        vi: [
          'Bật Bếp điện (nhấn nút ⏻ trên bếp hoặc bảng trái) và giữ nhiệt độ mục tiêu 170°C để tách nước Ethanol tạo khí C₂H₄.',
          'Quan sát nhiệt kế tăng lên ~170°C, khí C₂H₄ sủi bọt qua bình rửa khí NaOH (loại SO₂/CO₂) và đuổi hết không khí (100%).',
          'Để đầu ống dẫn khí ở nhánh Nước Br₂: quan sát dung dịch Br₂ chuyển từ vàng cam → vàng nhạt → không màu (có thể nhấn + Thêm Br₂ để thử lại hoặc tắt Rửa NaOH để so sánh hiện tượng nhiễu SO₂).',
          'Chuyển sang nhánh Đốt cháy, gắn Ống thủy tinh vuốt nhọn, quẹt diêm châm đèn cồn (hoặc nhấn Châm lửa C₂H₄) để quan sát ethylene cháy sáng tỏa nhiều nhiệt.'
        ],
        en: [
          'Turn ON the electric heater (click ⏻ on heater or left deck) at 170°C optimal temperature to dehydrate ethanol into C₂H₄.',
          'Watch the mercury thermometer rise to ~170°C as C₂H₄ bubbles through the NaOH wash bottle (removing SO₂/CO₂) until air purging hits 100%.',
          'Observe orange-amber Br₂ water decolorize smoothly to colorless (click + Refill Br₂ to repeat, or toggle NaOH off to compare SO₂ interference).',
          'Switch to Burn C₂H₄, attach the tapered glass nozzle, ignite the spirit lamp with a match (or click Ignite C₂H₄) and observe the bright yellow-orange flame.'
        ]
      },
      equations: [
        'C₂H₅OH —(H₂SO₄ đặc, 170°C)→ C₂H₄↑ + H₂O',
        'SO₂ + 2NaOH → Na₂SO₃ + H₂O (rửa khí loại tạp chất acid)',
        'CH₂=CH₂ + Br₂ (vàng cam) → CH₂Br–CH₂Br (không màu)',
        'C₂H₄ + 3O₂ —t°→ 2CO₂ + 2H₂O (ngọn lửa vàng sáng, tỏa nhiệt)'
      ],
      phenomena: {
        vi: [
          'Ở ~170°C hỗn hợp C₂H₅OH + H₂SO₄ đặc sôi mạnh, giải phóng dòng khí C₂H₄ không màu đi qua bình rửa NaOH.',
          'Khi sục vào nước Br₂: màu vàng cam nhạt dần rồi mất màu hoàn toàn tạo 1,2-dibromoethane không màu.',
          'Khi đốt ở đầu ống thủy tinh vuốt nhọn: ethylene cháy với ngọn lửa vàng cam sáng (lõi xanh) tỏa nhiều nhiệt.',
          'Nếu tăng nhiệt độ lên ≥190°C hỗn hợp sẫm màu do carbon hóa; nếu hạ về ~140°C ưu tiên tạo diethyl ether.'
        ],
        en: [
          'At ~170°C the ethanol/H₂SO₄ mixture bubbles briskly, evolving colorless C₂H₄ through the NaOH gas wash bottle.',
          'Orange-amber bromine water fades smoothly to colorless as Br₂ adds across the C=C double bond.',
          'At the tapered glass nozzle, ethylene burns with a bright luminous yellow-orange flame and inner blue core.',
          'Overheating (≥190°C) causes carbonization/SO₂ impurities; ~140°C favors diethyl ether.'
        ]
      },
      conclusion: { vi: 'Ethylene (C₂H₄) có liên kết đôi C=C với liên kết π kém bền nên dễ tham gia phản ứng cộng làm mất màu nước bromine và cháy mạnh tỏa nhiều nhiệt; bình rửa khí NaOH giúp loại bỏ tạp chất khí acid SO₂, CO₂.', en: 'Ethylene undergoes easy addition with Br₂ across its C=C π-bond and burns exothermically; NaOH scrubbing removes acidic SO₂/CO₂ impurities.' },
      safety: { vi: 'Chỉ đốt khí ethylene sau khi đã đuổi sạch không khí khỏi ống dẫn (100%) và luôn gắn đầu ống vuốt nhọn; cẩn thận với H₂SO₄ đặc và nước bromine.', en: 'Ignite ethylene only after air is fully purged (100%) through the tapered nozzle; handle conc. H₂SO₄ and Br₂ carefully.' },
      targetGoals: ['ethylene_prep', 'ethylene_br2', 'ethylene_burn'],
      reagents: ['Ethanol', 'H2SO4_conc', 'NaOH', 'Br2_aq'],
      quickTools: ['ethylene_rig', 'spirit_lamp', 'matchbox'],
      preset: {
        ethyleneRigs: [{ x: 315, y: 465, showKMnO4: false, targetTemp: 170, naohWash: true, destination: 'br2' }],
        spiritLamps: [{ x: 525, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 615, y: 465 }]
      }
    },

    {
      id: 'k9_b26_ethanol_burn',
      topic: 'organic',
      grade: 'khtn9',
      lesson: 'Bài 26 (tr. 119)',
      badge: { vi: 'KHTN 9 · Bài 26', en: 'Sci 9 · L26' },
      thumbType: 'dish_burn',
      title: { vi: 'Phản ứng cháy của Ethylic alcohol (Cồn 96° trong bát sứ)', en: 'Combustion of Ethylic Alcohol (Ethanol in Porcelain Dish)' },
      shortTitle: { vi: 'Đốt cháy Ethylic alcohol', en: 'Ethanol Combustion' },
      summary: { vi: 'Cho khoảng 1 mL ethylic alcohol vào bát sứ và châm lửa bằng que đóm → cồn cháy với ngọn lửa xanh lam êm dịu, tỏa nhiều nhiệt.', en: 'Place 1 mL ethanol in a porcelain dish and ignite with a burning splint to observe a clean blue flame.' },
      steps: {
        vi: [
          'Dùng ống hút nhỏ dung dịch Ethanol (C₂H₅OH) vào bát sứ chịu nhiệt.',
          'Châm lửa đèn cồn bằng hộp diêm rồi châm que đóm đang cháy.',
          'Đưa đầu que đóm đang cháy lại sát miệng bát sứ → cồn bùng cháy với ngọn lửa màu xanh lam tỏa nhiệt mạnh.'
        ],
        en: [
          'Dispense ~1 mL ethanol into the porcelain dish.',
          'Ignite the wooden splint over the spirit lamp.',
          'Bring the lit splint to the dish rim to ignite ethanol with a pale-blue flame.'
        ]
      },
      equations: ['C₂H₅OH + 3O₂ —t°→ 2CO₂ + 3H₂O (tỏa nhiệt mạnh)'],
      phenomena: { vi: ['Ethylic alcohol bốc cháy dễ dàng với ngọn lửa màu xanh lam nhạt, hầu như không có khói đen và tỏa nhiều nhiệt.'], en: ['Ethanol ignites readily with a smokeless pale-blue exothermic flame.'] },
      conclusion: { vi: 'Ethanol cháy mạnh tỏa nhiều nhiệt nên được dùng làm nhiên liệu (đèn cồn, xăng sinh học E5).', en: 'Ethanol burns cleanly with high heat release, making it a useful fuel.' },
      safety: { vi: 'Không lấy quá 1 mL cồn vào bát sứ; không bao giờ rót thêm cồn khi đang cháy!', en: 'Never exceed 1 mL ethanol or pour alcohol onto an open flame!' },
      targetGoals: ['dish_ethanol_burn'],
      reagents: ['Ethanol'],
      quickTools: ['porcelain_dish', 'dropper', 'glowing_splint', 'spirit_lamp', 'matchbox'],
      preset: {
        dishes: [{ x: 255, y: 465, hasHeatPad: true }],
        spiritLamps: [{ x: 405, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 505, y: 465 }],
        splints: [{ x: 350, y: 290 }],
        bottles: [{ chemId: 'Ethanol', x: 610, y: 465 }],
        tools: [{ type: 'dropper', x: 515, y: 245 }]
      }
    },

    {
      id: 'k9_b26_ethanol_na',
      topic: 'organic',
      grade: 'khtn9',
      lesson: 'Bài 26 (tr. 120)',
      badge: { vi: 'KHTN 9 · Bài 26', en: 'Sci 9 · L26' },
      thumbType: 'h2_metal_acid',
      title: { vi: 'Phản ứng của Ethylic alcohol với kim loại Natri (Na)', en: 'Reaction of Ethylic Alcohol with Sodium Metal' },
      shortTitle: { vi: 'Ethylic alcohol + Natri (Na)', en: 'Ethanol + Sodium' },
      summary: { vi: 'Thả mẩu Na vào ống nghiệm chứa Ethanol tuyệt đối → mẩu Na chìm xuống đáy, tan dần và sủi bọt khí H₂ không màu êm dịu hơn so với nước.', en: 'Drop sodium into absolute ethanol: Na sinks (denser than ethanol) and dissolves steadily with gentle colorless H₂ bubbles.' },
      steps: {
        vi: [
          'Nhỏ dung dịch Ethanol (C₂H₅OH) vào ống nghiệm trên giá đỡ.',
          'Dùng thìa thủy tinh hoặc panh lấy 1 mẩu nhỏ kim loại Na thả vào ống nghiệm.',
          'Quan sát mẩu Na chìm xuống đáy ống nghiệm, không nóng chảy thành giọt chạy như trong nước mà sủi bọt khí H₂ êm dịu và tan dần.'
        ],
        en: [
          'Dispense ethanol into a test tube.',
          'Drop a small piece of sodium metal using the spatula or forceps.',
          'Watch sodium sink and evolve steady colorless H₂ bubbles more calmly than in water.'
        ]
      },
      equations: ['2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑'],
      phenomena: { vi: ['Mẩu Na chìm xuống đáy ống nghiệm (vì d_Na > d_ethanol), tan dần và giải phóng dòng bọt khí H₂ không màu liên tục.'], en: ['Sodium sinks in ethanol and dissolves with a steady stream of colorless H₂ bubbles.'] },
      conclusion: { vi: 'Phân tử ethylic alcohol có nhóm –OH linh động nên phản ứng được với kim loại kiềm giải phóng khí H₂.', en: 'The hydroxyl (–OH) proton in ethanol reacts with sodium to evolve H₂.' },
      safety: { vi: 'Dùng ống nghiệm thật khô và mẩu Na nhỏ bằng hạt ngô.', en: 'Use dry glassware and a small piece of sodium.' },
      targetGoals: ['ethanol_na'],
      reagents: ['Ethanol_abs', 'Na'],
      quickTools: ['test_tube', 'tube_rack', 'dropper', 'forceps', 'filter_paper'],
      preset: {
        racks: [{ x: 145, y: 465, slots: 2, tubes: [true, true] }],
        accessories: [{ type: 'filter_paper', x: 315, y: 465 }],
        bottles: [{ chemId: 'Ethanol_abs', x: 455, y: 465 }, { chemId: 'Na', x: 555, y: 465 }],
        tools: [{ type: 'dropper', x: 365, y: 245 }, { type: 'forceps', x: 440, y: 245 }]
      }
    },

    {
      id: 'k9_b27_acetic_props',
      topic: 'organic',
      grade: 'khtn9',
      lesson: 'Bài 27 (tr. 124)',
      badge: { vi: 'KHTN 9 · Bài 27', en: 'Sci 9 · L27' },
      thumbType: 'acid_base_indicators',
      title: { vi: 'Tính chất hóa học của Acetic acid (Quỳ tím, Mg, CuO, NaOH, CaCO₃)', en: 'Chemical Properties of Acetic Acid (Litmus, Mg, CuO, NaOH, CaCO₃)' },
      shortTitle: { vi: 'Tính chất của Acetic acid', en: 'Acetic Acid Properties' },
      summary: { vi: 'Thực hiện đủ 5 thí nghiệm đặc trưng của CH₃COOH 10%: quỳ tím hóa đỏ hồng dịu, phản ứng với Mg, CaCO₃, trung hòa NaOH và hòa tan CuO khi đun nóng.', en: 'Test 10% CH₃COOH with litmus (soft rose-red), Mg, CaCO₃, NaOH neutralization, and heat-activated CuO dissolution.' },
      steps: {
        vi: [
          'Nhỏ CH₃COOH lên giấy quỳ tím đặt trên mặt kính đồng hồ → quỳ hóa đỏ hồng dịu.',
          'Thử CH₃COOH với mảnh Mg (sủi bọt H₂), đá vôi CaCO₃ (sủi bọt CO₂), và NaOH + PP (mất màu hồng).',
          'Cho bột CuO + CH₃COOH rồi đặt vào chậu nước nóng 72°C (hoặc đun nhẹ) → CuO tan dần tạo dung dịch xanh lam.'
        ],
        en: [
          'Drop CH₃COOH onto litmus paper → soft rose-red color.',
          'React CH₃COOH with Mg (H₂ bubbles), CaCO₃ (CO₂ bubbles), and pink NaOH + PP.',
          'Heat CuO + CH₃COOH in the 72°C water bath to watch it dissolve into blue copper(II) acetate.'
        ]
      },
      equations: [
        'Mg + 2CH₃COOH → (CH₃COO)₂Mg + H₂↑',
        'CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + H₂O + CO₂↑',
        'CuO + 2CH₃COOH —t°→ (CH₃COO)₂Cu (xanh lam) + H₂O',
        'NaOH + CH₃COOH → CH₃COONa + H₂O'
      ],
      phenomena: { vi: ['CH₃COOH có đầy đủ tính chất của một acid yếu: làm quỳ hóa đỏ hồng dịu, giải phóng H₂ với Mg, CO₂ với CaCO₃, trung hòa NaOH và hòa tan CuO khi đun nóng.'], en: ['CH₃COOH demonstrates all weak acid behaviors: rose-red litmus, H₂ with Mg, CO₂ with CaCO₃, neutralization, and warm CuO dissolution.'] },
      conclusion: { vi: 'Acetic acid mang đầy đủ tính chất hóa học chung của một acid.', en: 'Acetic acid exhibits all characteristic properties of a weak acid.' },
      safety: { vi: 'Hơ đều ống nghiệm nếu đun trực tiếp trên đèn cồn, hoặc dùng chậu nước nóng 72°C an toàn.', en: 'Use the 72°C water bath or preheat evenly over the spirit lamp.' },
      targetGoals: ['ind_weak_acid', 'mg_acid', 'caco3_hcl', 'naoh_hcl_neutral', 'cuo_heat_acid'],
      reagents: ['LitmusBook', 'CH3COOH', 'Mg', 'CuO', 'CaCO3', 'NaOH', 'Phenolphthalein'],
      quickTools: ['test_tube', 'tube_rack', 'watch_glass', 'water_bath', 'dropper', 'spatula', 'forceps'],
      preset: {
        racks: [
          { x: 90, y: 465, slots: 2, tubes: [true, true] },
          { x: 225, y: 465, slots: 2, tubes: [true, true] }
        ],
        waterBaths: [{ x: 390, y: 465, mode: 'hot', temp: 72 }],
        watchGlasses: [{ x: 155, y: 345 }],
        bottles: [
          { chemId: 'LitmusBook', x: 68, y: 345 },
          { chemId: 'CH3COOH', x: 520, y: 465 },
          { chemId: 'Mg', x: 580, y: 465 },
          { chemId: 'CaCO3', x: 640, y: 465 },
          { chemId: 'CuO', x: 520, y: 345 },
          { chemId: 'NaOH', x: 580, y: 345 },
          { chemId: 'Phenolphthalein', x: 640, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 345, y: 230 }, { type: 'spatula', x: 405, y: 230 }, { type: 'forceps', x: 465, y: 230 }]
      }
    },

    {
      id: 'k9_b27_esterification',
      topic: 'organic',
      grade: 'khtn9',
      lesson: 'Bài 27 (tr. 125)',
      badge: { vi: 'KHTN 9 · Bài 27', en: 'Sci 9 · L27' },
      thumbType: 'ester_2layer',
      title: { vi: 'Phản ứng Ester hóa giữa Acetic acid và Ethylic alcohol', en: 'Esterification of Acetic Acid & Ethanol (2-Layer Ethyl Acetate)' },
      shortTitle: { vi: 'Phản ứng Ester hóa', en: 'Esterification (2-Layer)' },
      summary: { vi: 'Đun cách thủy hỗn hợp Ethanol + CH₃COOH + xúc tác H₂SO₄ đặc trong chậu nước nóng 72°C để quan sát sự tách 2 lớp chất lỏng trong suốt không màu (Ethyl acetate nổi trên mặt).', en: 'Heat ethanol + acetic acid + conc. H₂SO₄ in a 72°C hot-water bath to watch crystal-clear colorless ethyl acetate separate into an upper layer.' },
      steps: {
        vi: [
          'Nhỏ lần lượt Ethanol, CH₃COOH và một lượng nhỏ xúc tác H₂SO₄ đặc vào ống nghiệm (đã có hạt đá bọt chống sôi bồng).',
          'Đặt ống nghiệm vào Chậu nước nóng 72°C đun cách thủy (~20–30 giây; có thể bật 2×–4×).',
          'Chuyển sang làm nguội rồi nhỏ dung dịch NaCl bão hòa → ranh giới 2 lớp chất lỏng trong suốt không màu tách sắc nét, lớp ester Ethyl acetate nhẹ nổi lên trên!'
        ],
        en: [
          'Combine ethanol, acetic acid, and conc. H₂SO₄ catalyst in the test tube (with boiling chips).',
          'Warm in the 72°C water bath (~20–30 s; 2×/4× speed optional).',
          'Cool briefly and add saturated NaCl solution (salting-out) → crystal-clear colorless ethyl acetate separates cleanly as a distinct upper layer!'
        ]
      },
      equations: ['CH₃COOH + C₂H₅OH ⇌(H₂SO₄ đặc, t°) CH₃COOC₂H₅ (không màu, tách lớp trên) + H₂O'],
      phenomena: { vi: ['Sau khi đun cách thủy có H₂SO₄ đặc và thêm dd NaCl bão hòa, lớp ester Ethyl acetate trong suốt không màu tách lớp sắc nét ở phía trên.'], en: ['After water-bath heating with conc. H₂SO₄ and adding saturated NaCl, colorless ethyl acetate separates sharply on top.'] },
      conclusion: { vi: 'Carboxylic acid tác dụng với alcohol (xúc tác H₂SO₄ đặc, đun nóng) tạo ester ít tan; NaCl bão hòa giúp tách lớp sắc nét.', en: 'Esterification with conc. H₂SO₄ yields a fragrant ester; saturated NaCl salting-out clarifies the 2-phase boundary.' },
      safety: { vi: 'Có hạt đá bọt chống sôi trào; cẩn thận khi nhỏ H₂SO₄ đặc.', en: 'Boiling chips prevent bumping; handle conc. H₂SO₄ carefully.' },
      targetGoals: ['ester_2layer'],
      reagents: ['Ethanol', 'CH3COOH', 'H2SO4_conc', 'NaCl_sat'],
      quickTools: ['water_bath', 'ice_bath', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true], tubePresets: [{ boilingChips: true }, {}] }],
        waterBaths: [{ x: 280, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'Ethanol', x: 455, y: 465 },
          { chemId: 'CH3COOH', x: 530, y: 465 },
          { chemId: 'H2SO4_conc', x: 605, y: 465 },
          { chemId: 'NaCl_sat', x: 530, y: 345 }
        ],
        tools: [{ type: 'dropper', x: 390, y: 245 }, { type: 'dropper', x: 450, y: 245 }]
      }
    },

    {
      id: 'k9_b29_silver_mirror',
      topic: 'organic',
      grade: 'khtn9',
      lesson: 'Bài 29 (tr. 132)',
      badge: { vi: 'KHTN 9 · Bài 29', en: 'Sci 9 · L29' },
      thumbType: 'silver_mirror',
      title: { vi: 'Phản ứng tráng bạc của Glucose (Thuốc thử Tollens)', en: 'Silver Mirror Reaction of Glucose (Tollens Reagent)' },
      shortTitle: { vi: 'Phản ứng tráng bạc Glucose', en: 'Glucose Silver Mirror' },
      summary: { vi: 'Tạo thuốc thử Tollens từ AgNO₃ + NH₃, thêm dung dịch Glucose rồi ngâm vào chậu nước nóng 72°C → xuất hiện lớp gương bạc sáng bóng bám lên thành ống nghiệm.', en: 'Prepare Tollens reagent (AgNO₃ + NH₃), add glucose, and warm in a 72°C water bath to coat the inner tube wall with a gleaming silver mirror.' },
      steps: {
        vi: [
          'Nhỏ dung dịch AgNO₃ và dung dịch NH₃ vào ống nghiệm để tạo dung dịch thuốc thử Tollens trong suốt.',
          'Nhỏ tiếp dung dịch Glucose vào ống nghiệm.',
          'Đặt ống nghiệm vào Chậu thủy tinh nước nóng 72°C và quan sát lớp bạc trắng sáng như gương phủ dần lên thành ống nghiệm.'
        ],
        en: [
          'Combine AgNO₃ and NH₃ in a test tube to form Tollens reagent.',
          'Add glucose solution.',
          'Immerse the tube in the 72°C hot-water bath and watch a shiny metallic silver mirror form on the inner glass.'
        ]
      },
      equations: ['CH₂OH(CHOH)₄CHO + 2[Ag(NH₃)₂]OH —t°→ CH₂OH(CHOH)₄COONH₄ + 2Ag↓ (gương bạc) + 3NH₃ + H₂O'],
      phenomena: { vi: ['Sau khi ngâm nước nóng, xuất hiện lớp kim loại bạc (Ag) trắng sáng bóng như gương bám chặt trên thành trong ống nghiệm.'], en: ['A bright reflective silver mirror coats the inside of the glass test tube during warm water-bath heating.'] },
      conclusion: { vi: 'Glucose có nhóm aldehyde (–CHO) nên tham gia phản ứng tráng bạc với thuốc thử Tollens.', en: 'Glucose contains an aldehyde group capable of reducing Tollens reagent to metallic silver.' },
      safety: { vi: 'Không lắc mạnh ống nghiệm khi đang ngâm nước nóng để lớp gương bạc bám đều và sáng đẹp.', en: 'Keep the tube still in the water bath for an even mirror coating.' },
      targetGoals: ['silver_mirror'],
      reagents: ['AgNO3', 'NH3', 'Glucose'],
      quickTools: ['water_bath', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 115, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 305, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'AgNO3', x: 470, y: 465 },
          { chemId: 'NH3', x: 550, y: 465 },
          { chemId: 'Glucose', x: 630, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 410, y: 245 }, { type: 'dropper', x: 470, y: 245 }]
      }
    },

    {
      id: 'k9_b30_starch_iodine',
      topic: 'organic',
      grade: 'khtn9',
      lesson: 'Bài 30 (tr. 136)',
      badge: { vi: 'KHTN 9 · Bài 30', en: 'Sci 9 · L30' },
      thumbType: 'starch_iodine',
      title: { vi: 'Phản ứng màu của Hồ tinh bột với dung dịch Iodine (I₂)', en: 'Starch–Iodine Color Reaction (Deep Blue-Violet Complex)' },
      shortTitle: { vi: 'Hồ tinh bột + Iodine (I₂)', en: 'Starch + Iodine Test' },
      summary: { vi: 'Nhỏ vài giọt dung dịch Iodine vào ống nghiệm chứa hồ tinh bột → dung dịch chuyển sang màu xanh tím đậm đặc trưng.', en: 'Add iodine solution to starch paste to observe an instant deep blue-violet complex.' },
      steps: {
        vi: [
          'Nhỏ dung dịch Hồ tinh bột vào ống nghiệm trên giá đỡ.',
          'Mở nút lọ dung dịch I₂/KI và nhỏ 1–2 lần vào ống nghiệm chứa hồ tinh bột.',
          'Quan sát dung dịch lập tức chuyển sang màu xanh tím đậm đặc trưng (khi đun nóng màu nhạt đi và để nguội màu hiện lại).'
        ],
        en: [
          'Dispense starch solution into a test tube.',
          'Add a few drops of iodine (I₂/KI) solution.',
          'Observe the instant deep blue-violet starch–iodine complex.'
        ]
      },
      equations: ['Hồ tinh bột (amylose xoắn) + I₂ → Hợp chất màu xanh tím đậm'],
      phenomena: { vi: ['Dung dịch hồ tinh bột lập tức chuyển sang màu xanh tím đậm ngay khi tiếp xúc với I₂.'], en: ['The starch solution instantly turns intense blue-violet upon adding iodine.'] },
      conclusion: { vi: 'Dung dịch iodine (I₂) là thuốc thử đặc trưng để nhận biết tinh bột và ngược lại.', en: 'Iodine solution is the classic specific indicator for starch.' },
      safety: { vi: 'Iodine có thể làm ố nâu quần áo và da, thao tác cẩn thận.', en: 'Iodine stains skin and fabric; handle neatly.' },
      targetGoals: ['starch_i2'],
      reagents: ['Starch', 'I2_aq'],
      quickTools: ['test_tube', 'tube_rack', 'dropper', 'water_bath', 'ice_bath'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 270, y: 465, mode: 'hot', temp: 72 }, { x: 480, y: 465, mode: 'ice', temp: 0 }],
        bottles: [{ chemId: 'Starch', x: 615, y: 465 }, { chemId: 'I2_aq', x: 615, y: 345 }],
        tools: [{ type: 'dropper', x: 375, y: 245 }]
      }
    },

    {
      id: 'k9_b30_starch_hydrolysis',
      topic: 'organic',
      grade: 'khtn9',
      lesson: 'Bài 30 (tr. 136)',
      badge: { vi: 'KHTN 9 · Bài 30', en: 'Sci 9 · L30' },
      thumbType: 'starch_iodine',
      title: { vi: 'Thí nghiệm thủy phân tinh bột trong môi trường acid (HCl)', en: 'Acid-Catalyzed Hydrolysis of Starch (Verified by Iodine Test)' },
      shortTitle: { vi: 'Thủy phân tinh bột (HCl, t°)', en: 'Starch Hydrolysis' },
      summary: { vi: 'So sánh 2 ống hồ tinh bột ngâm nước nóng: ống (1) có xúc tác HCl bị thủy phân thành glucose (không còn hóa xanh tím với I₂), ống (2) không có HCl vẫn hóa xanh tím.', en: 'Heat starch with vs without HCl in a hot-water bath; hydrolyzed starch no longer turns blue-violet with iodine.' },
      steps: {
        vi: [
          'Nhỏ Hồ tinh bột vào cả 2 ống (1) và (2); thêm dd HCl vào ống (1).',
          'Đặt ống (1) vào Chậu nước nóng 72°C trong ~10–15 giây (có thể bật 2×–4×) để thủy phân hoàn toàn tinh bột thành glucose.',
          'Nhấc ống (1) làm nguội trong Cốc nước lạnh (tránh sai lệch do phức I₂–tinh bột tự mất màu khi nóng!), rồi nhỏ I₂ vào cả 2 ống: ống (1) không xanh tím, ống (2) xanh tím đậm!'
        ],
        en: [
          'Add starch solution to tubes 1 and 2; add HCl to tube 1.',
          'Heat tube 1 in the 72°C hot-water bath for ~10–15 s to completely hydrolyze starch into glucose.',
          'Cool tube 1 in the cold water beaker first (since hot starch also loses iodine color!), then test both tubes with I₂: tube 1 stays amber, tube 2 turns deep blue-violet!'
        ]
      },
      equations: ['(C₆H₁₀O₅)ₙ + nH₂O —H⁺, t°→ nC₆H₁₂O₆ (Glucose)'],
      phenomena: { vi: ['Sau khi đun đủ thời gian và làm nguội, ống (1) nhỏ I₂ giữ màu nâu vàng nhạt (hết tinh bột), còn ống (2) hóa xanh tím đậm.'], en: ['After heating and cooling, hydrolyzed tube 1 stays pale amber with I₂ while control tube 2 turns deep blue-violet.'] },
      conclusion: { vi: 'Tinh bột bị thủy phân hoàn toàn trong môi trường acid khi đun nóng tạo thành glucose.', en: 'Starch undergoes complete acid-catalyzed hydrolysis to glucose upon heating.' },
      safety: { vi: 'Luôn làm nguội ống nghiệm trước khi thử bằng dung dịch I₂.', en: 'Always cool the tube before performing the iodine test.' },
      targetGoals: ['starch_hydrolyzed', 'starch_i2'],
      reagents: ['Starch', 'HCl', 'I2_aq'],
      quickTools: ['water_bath', 'beaker', 'test_tube', 'tube_rack', 'dropper'],
      preset: {
        racks: [{ x: 95, y: 465, slots: 2, tubes: [true, true] }],
        beakers: [{ x: 195, y: 465, maxMl: 100, label: 'Làm nguội', temp: 20, liquidVol: 72, reagents: { H2O: 12 }, liquidRGBA: [212, 238, 255, 0.28] }],
        waterBaths: [{ x: 350, y: 465, mode: 'hot', temp: 72 }],
        bottles: [
          { chemId: 'Starch', x: 500, y: 465 },
          { chemId: 'HCl', x: 570, y: 465 },
          { chemId: 'I2_aq', x: 640, y: 465 }
        ],
        tools: [{ type: 'dropper', x: 420, y: 245 }, { type: 'dropper', x: 480, y: 245 }]
      }
    },

    {
      id: 'k9_b31_protein_props',
      topic: 'organic',
      grade: 'khtn9',
      lesson: 'Bài 31 (tr. 139)',
      badge: { vi: 'KHTN 9 · Bài 31', en: 'Sci 9 · L31' },
      thumbType: 'protein_biuret',
      title: { vi: 'Tính chất của Protein: Sự đông tụ bởi Acid (HCl) và Nhiệt độ', en: 'Properties of Protein: Coagulation by Acid & Heating' },
      shortTitle: { vi: 'Sự đông tụ Protein', en: 'Protein Coagulation' },
      summary: { vi: 'Quan sát lòng trắng trứng (albumin) bị đông tụ thành đám kết tủa trắng đục khi nhỏ acid HCl 1 M hoặc khi đun nóng trên đèn cồn / chậu nước nóng.', en: 'Observe egg white albumin coagulate into opaque white curds upon adding HCl or heating.' },
      steps: {
        vi: [
          'Nhỏ dung dịch Lòng trắng trứng (Protein) vào cả 2 ống nghiệm (1) và (2).',
          'Ống (1): Nhỏ vài giọt dd HCl 1 M → protein đông tụ trắng đục ngay lập tức.',
          'Ống (2): Đặt vào Chậu nước nóng 72°C hoặc dùng kẹp gỗ hơ nóng trên đèn cồn → protein đông tụ thành khối trắng đục.'
        ],
        en: [
          'Dispense egg white protein into tubes 1 and 2.',
          'Tube 1: Add 1 M HCl → immediate white coagulation.',
          'Tube 2: Warm in the 72°C water bath or over the spirit lamp → thermal coagulation.'
        ]
      },
      equations: ['Protein (lỏng, trong mờ) —H⁺ hoặc t°→ Protein đông tụ (rắn trắng đục)'],
      phenomena: { vi: ['Cả khi thêm HCl lẫn khi đun nóng, lòng trắng trứng đều bị đông tụ thành mảng rắn trắng đục không tan lại.'], en: ['Both HCl and heat irreversibly coagulate egg white into opaque white curds.'] },
      conclusion: { vi: 'Protein bị đông tụ dưới tác dụng của nhiệt độ cao, acid, base hoặc muối kim loại nặng.', en: 'Proteins denature and coagulate under heat or strong acids.' },
      safety: { vi: 'Khi đun bằng đèn cồn cần hơ đều ống nghiệm tránh nứt vỡ.', en: 'Preheat evenly if using the spirit lamp.' },
      targetGoals: ['protein_coagulate'],
      reagents: ['EggWhite', 'HCl'],
      quickTools: ['test_tube', 'tube_rack', 'water_bath', 'spirit_lamp', 'matchbox', 'wooden_clamp', 'dropper'],
      preset: {
        racks: [{ x: 100, y: 465, slots: 2, tubes: [true, true] }],
        waterBaths: [{ x: 270, y: 465, mode: 'hot', temp: 72 }],
        spiritLamps: [{ x: 415, y: 465, isOpen: false, isLit: false }],
        matchboxes: [{ x: 495, y: 465 }],
        bottles: [{ chemId: 'EggWhite', x: 575, y: 465 }, { chemId: 'HCl', x: 645, y: 465 }],
        tools: [{ type: 'dropper', x: 380, y: 245 }, { type: 'wooden_clamp', x: 475, y: 245 }]
      }
    }
  ];

  NS.EXP_KHTN9 = EXP_KHTN9;
})(window);
