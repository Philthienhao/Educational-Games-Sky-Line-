/* ==========================================================================
   ChemLab Studio 2.5D — Bilingual 5-Question Curated Quiz Bank (112/112 Labs)
   100% hand-authored KNTT GDPT 2018 (KHTN 8–9 & Hóa học 10–12 + Extended + Sandbox)
   560 curated questions with balanced, randomized A/B/C/D answer positions.
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});

  const QUIZZES = {
  "k8_b1_ph_meter": [
    {
      "q": {
        "vi": "Trước khi nhúng bút đo pH sang mẫu dung dịch tiếp theo, thao tác chuẩn bắt buộc là gì?",
        "en": "What is the mandatory step before dipping a digital pH meter into the next sample?"
      },
      "options": {
        "vi": [
          "Hơ nóng đầu điện cực trên đèn cồn",
          "Tráng đầu điện cực bằng bình tia nước cất và thấm nhẹ bằng giấy lọc",
          "Nhúng trực tiếp vào lọ hóa chất gốc cho nhanh",
          "Lau khô đầu cầu thủy tinh bằng giấy nhám"
        ],
        "en": [
          "Heat the probe over a spirit lamp",
          "Rinse the electrode with distilled water and blot gently with filter paper",
          "Dip directly into the stock reagent bottle",
          "Scrub the glass bulb with sandpaper"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Giá trị pH của dung dịch HCl 0,1 M đo bằng bút đo pH gần nhất với giá trị nào?",
        "en": "What pH value is closest to 0.1 M HCl measured with a digital pH meter?"
      },
      "options": {
        "vi": [
          "pH ≈ 13,00 (môi trường base mạnh)",
          "pH ≈ 7,00 (môi trường trung tính)",
          "pH ≈ 1,00 (môi trường acid mạnh)",
          "pH ≈ 9,50 (môi trường kiềm yếu)"
        ],
        "en": [
          "pH ≈ 13.00 (strong base)",
          "pH ≈ 7.00 (neutral)",
          "pH ≈ 1.00 (strong acid)",
          "pH ≈ 9.50 (weak base)"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao không nên nhúng trực tiếp đầu dò bút đo pH vào lọ đựng hóa chất gốc?",
        "en": "Why should you avoid dipping a pH probe directly into a stock reagent bottle?"
      },
      "options": {
        "vi": [
          "Đầu dò thủy tinh không hoạt động trong lọ cổ hẹp",
          "Bút đo pH chỉ đo được nước cất",
          "Dung dịch gốc không có ion H⁺ hay OH⁻",
          "Gây nhiễm bẩn chéo làm sai lệch nồng độ toàn bộ lọ hóa chất gốc"
        ],
        "en": [
          "Glass probes fail in narrow bottles",
          "pH meters only read distilled water",
          "Stock solutions contain no H⁺ or OH⁻ ions",
          "It risks cross-contaminating the entire stock bottle"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Xếp các mẫu: nước cất, dung dịch HCl 0,1 M, dung dịch NaOH 0,1 M theo chiều pH tăng dần:",
        "en": "Order distilled water, 0.1 M HCl, and 0.1 M NaOH by increasing pH:"
      },
      "options": {
        "vi": [
          "HCl 0,1 M < Nước cất < NaOH 0,1 M",
          "Nước cất < HCl 0,1 M < NaOH 0,1 M",
          "HCl 0,1 M < NaOH 0,1 M < Nước cất",
          "NaOH 0,1 M < Nước cất < HCl 0,1 M"
        ],
        "en": [
          "0.1 M HCl < Distilled water < 0.1 M NaOH",
          "Distilled water < 0.1 M HCl < 0.1 M NaOH",
          "0.1 M HCl < 0.1 M NaOH < Distilled water",
          "0.1 M NaOH < Distilled water < 0.1 M HCl"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Ưu điểm nổi bật của bút đo pH điện tử so với giấy quỳ tím là:",
        "en": "What is the main advantage of an electronic pH meter over litmus paper?"
      },
      "options": {
        "vi": [
          "Đo được cả khối lượng chất tan trong cốc",
          "Cho biết giá trị pH định lượng chính xác đến 0,01 đơn vị",
          "Chỉ phân biệt được acid mạnh hay yếu bằng màu sắc",
          "Không cần rửa đầu dò giữa các lần đo"
        ],
        "en": [
          "Measures solute mass in grams",
          "Provides quantitative pH readings accurate to 0.01 units",
          "Only distinguishes strong vs weak acids by color",
          "Needs no rinsing between samples"
        ]
      },
      "ans": 1
    }
  ],
  "k8_b2_water_phase": [
    {
      "q": {
        "vi": "Trong quá trình đun nước lỏng sôi và ngưng tụ hơi lên mặt kính đồng hồ, đã xảy ra loại biến đổi nào?",
        "en": "What type of change occurs when liquid water boils and condenses on a watch glass?"
      },
      "options": {
        "vi": [
          "Biến đổi hóa học vì nước tách thành H₂ và O₂",
          "Phản ứng oxi hóa – khử tỏa nhiệt mạnh",
          "Phản ứng phân hủy nhiệt tạo hợp chất mới",
          "Biến đổi vật lí vì không tạo thành chất mới (vẫn là H₂O)"
        ],
        "en": [
          "Chemical change splitting water into H₂ and O₂",
          "Exothermic redox reaction",
          "Thermal decomposition into new compounds",
          "Physical change because no new substance forms (still H₂O)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Ở áp suất tiêu chuẩn (1 atm), nhiệt độ trên nhiệt kế duy trì ổn định trong lúc nước đang sôi là:",
        "en": "At standard pressure (1 atm), the thermometer remains steady while water boils at:"
      },
      "options": {
        "vi": [
          "100 °C",
          "50 °C",
          "0 °C",
          "78,3 °C"
        ],
        "en": [
          "100 °C",
          "50 °C",
          "0 °C",
          "78.3 °C"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vai trò của kiềng sắt và lưới tản nhiệt gốm khi đun cốc thủy tinh chứa nước trên đèn cồn là:",
        "en": "What is the role of the iron tripod and ceramic wire gauze when heating a beaker over a spirit lamp?"
      },
      "options": {
        "vi": [
          "Làm giảm nhiệt độ sôi của nước xuống 60 °C",
          "Cung cấp chất xúc tác cho nước sôi nhanh hơn",
          "Phân bố nhiệt đều khắp đáy cốc, tránh sốc nhiệt làm nứt vỡ thủy tinh",
          "Hấp thụ hơi nước thoát ra khỏi cốc"
        ],
        "en": [
          "Lower the boiling point of water to 60 °C",
          "Catalyze water boiling",
          "Distribute heat evenly across the beaker base to prevent thermal shock",
          "Absorb escaping water vapor"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Hiện tượng nào xuất hiện ở mặt dưới mặt kính đồng hồ đặt trên miệng cốc nước đang sôi?",
        "en": "What forms on the underside of a watch glass placed over a beaker of boiling water?"
      },
      "options": {
        "vi": [
          "Các giọt nước trong suốt ngưng tụ từ hơi nước gặp lạnh",
          "Lớp kết tủa màu trắng không tan",
          "Lớp muội than màu đen bám kín",
          "Khí màu nâu đỏ bốc lên mạnh"
        ],
        "en": [
          "Clear liquid droplets condensed from cooling water vapor",
          "Insoluble white precipitate",
          "Black soot coating",
          "Reddish-brown fumes"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Chuỗi chuyển thể xảy ra liên tiếp khi đun nước đá tan chảy, sôi rồi ngưng tụ là:",
        "en": "Which phase sequence occurs when melting ice, boiling water, and condensing steam?"
      },
      "options": {
        "vi": [
          "Rắn → Khí (thăng hoa) → Rắn (ngưng kết)",
          "Khí → Lỏng → Rắn",
          "Lỏng → Rắn (đông đặc) → Khí",
          "Rắn → Lỏng (nóng chảy) → Khí (hóa hơi) → Lỏng (ngưng tụ)"
        ],
        "en": [
          "Solid → Gas (sublimation) → Solid",
          "Gas → Liquid → Solid",
          "Liquid → Solid → Gas",
          "Solid → Liquid (melting) → Gas (vaporization) → Liquid (condensation)"
        ]
      },
      "ans": 3
    }
  ],
  "k8_b2_fe_s_change": [
    {
      "q": {
        "vi": "Trước khi đun nóng hỗn hợp bột Fe và bột S, khi đưa nam châm lại gần thành ống nghiệm thấy:",
        "en": "Before heating a mixture of Fe and S powders, bringing a magnet near the tube shows:"
      },
      "options": {
        "vi": [
          "Bột sắt (Fe) bị nam châm hút tách khỏi bột lưu huỳnh (S) màu vàng",
          "Không có chất nào bị nam châm hút",
          "Cả bột Fe và bột S đều bị nam châm đẩy ra xa",
          "Bột S chuyển thành màu đen và bị nam châm hút"
        ],
        "en": [
          "Iron powder is attracted to the magnet, separating from yellow sulfur",
          "Neither powder responds to the magnet",
          "Both Fe and S are repelled by the magnet",
          "Sulfur turns black and becomes magnetic"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Hiện tượng đặc trưng khi đun nóng hỗn hợp bột Fe và S (tỉ lệ khối lượng khoảng 7 : 4) là:",
        "en": "What is the signature observation when heating Fe and S powders (mass ratio ~7:4)?"
      },
      "options": {
        "vi": [
          "Hỗn hợp tan hết thành dung dịch màu xanh lam",
          "Hỗn hợp nóng đỏ rực tự cháy lan tỏa nhiệt, tạo chất rắn màu đen xám không bị nam châm hút",
          "Chỉ có sự nóng chảy vật lí rồi đông đặc lại như cũ",
          "Bột S bốc hơi hết còn lại bột Fe trắng sáng"
        ],
        "en": [
          "It dissolves into a blue liquid",
          "The mixture glows bright red exothermically, yielding a dark grey non-magnetic solid",
          "Only reversible melting occurs",
          "Sulfur evaporates leaving bright iron"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Phương trình hóa học đúng của phản ứng giữa sắt và lưu huỳnh khi đun nóng là:",
        "en": "What is the balanced chemical equation for heating iron with sulfur?"
      },
      "options": {
        "vi": [
          "3Fe + 2S —(t°)→ Fe₃S₂",
          "Fe + 2S —(t°)→ FeS₂",
          "Fe + S —(t°)→ FeS",
          "2Fe + 3S —(t°)→ Fe₂S₃"
        ],
        "en": [
          "3Fe + 2S —(heat)→ Fe₃S₂",
          "Fe + 2S —(heat)→ FeS₂",
          "Fe + S —(heat)→ FeS",
          "2Fe + 3S —(heat)→ Fe₂S₃"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao sản phẩm FeS sau khi nguội hầu như không bị nam châm hút như hỗn hợp ban đầu?",
        "en": "Why is the cooled FeS product not attracted to a magnet like the initial mixture?"
      },
      "options": {
        "vi": [
          "Vì nam châm mất từ tính khi đặt gần thủy tinh",
          "Vì bột Fe đã bay hơi hoàn toàn khỏi ống nghiệm",
          "Vì lưu huỳnh bao bọc ngăn từ trường xuyên qua",
          "Vì phản ứng hóa học đã tạo ra chất mới (FeS) có tính chất khác hẳn các chất đầu"
        ],
        "en": [
          "Glass blocks magnetic fields",
          "All iron vaporized during heating",
          "Sulfur shields magnetic forces",
          "A chemical reaction formed a new compound (FeS) with different properties"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Để tránh hơi lưu huỳnh độc thoát ra phòng thí nghiệm khi đun Fe + S, cần lưu ý gì?",
        "en": "How do you minimize toxic sulfur vapor escape when heating Fe + S?"
      },
      "options": {
        "vi": [
          "Đun trong bát sứ không có quạt thông gió",
          "Nút bông lỏng ở miệng ống nghiệm và đun lượng nhỏ đúng tỉ lệ",
          "Thêm nước lạnh vào hỗn hợp trước khi đun",
          "Đậy thật chặt nút cao su kín miệng ống khi đun nóng"
        ],
        "en": [
          "Heat a large pile in an open dish",
          "Loosely plug the mouth with cotton wool and heat a small stoichiometric amount",
          "Add cold water before heating",
          "Seal tightly with a rubber stopper while heating"
        ]
      },
      "ans": 1
    }
  ],
  "k8_b2_reaction_signs": [
    {
      "q": {
        "vi": "Những dấu hiệu trực quan nào chứng tỏ đã xảy ra phản ứng hóa học trong thí nghiệm?",
        "en": "Which visual signs confirm a chemical reaction has occurred?"
      },
      "options": {
        "vi": [
          "Thay đổi hình dạng bình chứa thủy tinh",
          "Làm bay hơi dung môi rồi ngưng tụ lại",
          "Xuất hiện chất kết tủa, sủi bọt khí, đổi màu dung dịch hoặc tỏa/thu nhiệt phát sáng",
          "Chỉ cần khuấy mạnh để chất rắn phân tán đều"
        ],
        "en": [
          "Changing the container shape",
          "Evaporating and re-condensing solvent",
          "Precipitate formation, gas evolution, color change, or heat/light emission",
          "Stirring a solid rapidly"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Khi nhỏ dung dịch BaCl₂ vào dung dịch Na₂SO₄, dấu hiệu phản ứng dễ nhận thấy nhất là:",
        "en": "When adding BaCl₂ solution to Na₂SO₄ solution, the clearest reaction sign is:"
      },
      "options": {
        "vi": [
          "Dung dịch chuyển sang màu tím hồng",
          "Ống nghiệm nóng đỏ và phát tia lửa",
          "Sủi bọt khí không màu mùi hắc",
          "Xuất hiện kết tủa màu trắng đục (BaSO₄↓)"
        ],
        "en": [
          "Solution turns violet-pink",
          "Tube glows red with sparks",
          "Pungent colorless gas bubbles",
          "Formation of a milky white precipitate (BaSO₄↓)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Thả viên kẽm (Zn) vào dung dịch HCl loãng tạo ra dấu hiệu nào sau đây?",
        "en": "Dropping zinc (Zn) into dilute HCl exhibits which sign?"
      },
      "options": {
        "vi": [
          "Viên Zn tan dần kèm sủi bọt khí không màu (H₂↑) và ống nghiệm ấm lên",
          "Dung dịch chuyển màu vàng đậm và lạnh đi",
          "Tạo kết tủa xanh lam dày đặc",
          "Không có hiện tượng gì ở nhiệt độ phòng"
        ],
        "en": [
          "Zinc dissolves with colorless gas bubbles (H₂↑) and mild warming",
          "Solution turns dark yellow and cools",
          "Dense blue precipitate forms",
          "No visible change at room temperature"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Cho dung dịch NaOH tác dụng với dung dịch CuSO₄ tạo thành kết tủa có công thức và màu sắc là:",
        "en": "Mixing NaOH with CuSO₄ forms a precipitate with formula and color:"
      },
      "options": {
        "vi": [
          "CuO màu đen",
          "Cu(OH)₂ màu xanh lam",
          "Na₂SO₄ màu trắng",
          "Cu₂O màu đỏ gạch"
        ],
        "en": [
          "Black CuO",
          "Blue Cu(OH)₂",
          "White Na₂SO₄",
          "Brick-red Cu₂O"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Phương trình hóa học nào sau đây thể hiện đúng phản ứng tạo kết tủa trắng BaSO₄?",
        "en": "Which equation correctly represents the formation of white BaSO₄ precipitate?"
      },
      "options": {
        "vi": [
          "BaCl + NaSO₄ → BaSO₄↓ + NaCl",
          "BaCl₂ + 2Na₂SO₄ → Ba(SO₄)₂↓ + 4NaCl",
          "BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl",
          "BaCl₂ + Na₂SO₄ → BaSO₃↓ + 2NaCl"
        ],
        "en": [
          "BaCl + NaSO₄ → BaSO₄↓ + NaCl",
          "BaCl₂ + 2Na₂SO₄ → Ba(SO₄)₂↓ + 4NaCl",
          "BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl",
          "BaCl₂ + Na₂SO₄ → BaSO₃↓ + 2NaCl"
        ]
      },
      "ans": 2
    }
  ],
  "k8_b4_solutions": [
    {
      "q": {
        "vi": "Trong cốc chứa nước muối (NaCl hòa tan hoàn toàn trong H₂O), chất nào là chất tan và chất nào là dung môi?",
        "en": "In aqueous saltwater (NaCl dissolved completely in H₂O), identify solute and solvent:"
      },
      "options": {
        "vi": [
          "Cả hai đều là chất tan không có dung môi",
          "Cả hai đều là dung môi lỏng",
          "Chất tan là NaCl, dung môi là nước (H₂O)",
          "Chất tan là nước (H₂O), dung môi là NaCl"
        ],
        "en": [
          "Both are solutes",
          "Both are liquid solvents",
          "Solute is NaCl; solvent is water (H₂O)",
          "Solute is water; solvent is NaCl"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Khi hòa tan tiếp NaCl vào dung dịch đến lúc muối không thể tan thêm được nữa ở nhiệt độ đó, ta thu được:",
        "en": "When no more NaCl can dissolve at a given temperature, the solution is:"
      },
      "options": {
        "vi": [
          "Hỗn hợp huyền phù không đồng nhất hoàn toàn",
          "Chất rắn tinh khiết",
          "Dung dịch chưa bão hòa NaCl",
          "Dung dịch bão hòa NaCl"
        ],
        "en": [
          "A purely heterogeneous suspension",
          "A pure solid",
          "An unsaturated NaCl solution",
          "A saturated NaCl solution"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Khi chiếu tia sáng mảnh (hiệu ứng Tyndall) qua dung dịch NaCl trong suốt và cốc nước đục CaCO₃, kết quả là:",
        "en": "Shining a thin light beam (Tyndall test) through clear NaCl solution vs muddy CaCO₃ suspension shows:"
      },
      "options": {
        "vi": [
          "Dung dịch NaCl đồng nhất không thấy vệt tia sáng rõ; huyền phù CaCO₃ tán xạ mạnh thấy rõ vệt sáng",
          "Chỉ dung dịch NaCl tạo vệt sáng đục mạnh",
          "Cả hai cốc đều cho vệt sáng tán xạ giống hệt nhau",
          "Ánh sáng không truyền qua được dung dịch NaCl"
        ],
        "en": [
          "Clear NaCl solution shows no beam scatter; CaCO₃ suspension scatters a bright visible beam",
          "Only NaCl scatters light strongly",
          "Both scatter identically",
          "Light cannot pass through NaCl solution"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Để phân biệt nhanh dung dịch đường/muối với huyền phù (như bột phấn/CaCO₃ trong nước), dấu hiệu chính là:",
        "en": "How do you quickly distinguish a true solution from a suspension (like CaCO₃ in water)?"
      },
      "options": {
        "vi": [
          "Dung dịch luôn có màu đậm hơn huyền phù",
          "Dung dịch trong suốt, đồng nhất, không lắng cặn khi để yên; huyền phù đục và lắng cặn xuống đáy",
          "Dung dịch không thể đi qua giấy lọc",
          "Huyền phù có nhiệt độ sôi thấp hơn nhiều"
        ],
        "en": [
          "Solutions are always darker",
          "A true solution is clear, homogeneous, and does not settle; a suspension is cloudy and settles",
          "Solutions cannot pass filter paper",
          "Suspensions boil much lower"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Ở 20 °C, độ tan của NaCl trong nước khoảng 36 g / 100 g H₂O. Nếu khuấy 20 g NaCl vào 100 g nước ở 20 °C ta được:",
        "en": "At 20 °C, NaCl solubility is ~36 g / 100 g H₂O. Stirring 20 g NaCl into 100 g water at 20 °C yields:"
      },
      "options": {
        "vi": [
          "Dung dịch quá bão hòa kết tinh ngay",
          "Hỗn hợp không tan chút nào",
          "Dung dịch chưa bão hòa (tan hoàn toàn, còn có thể hòa tan thêm ~16 g NaCl)",
          "Dung dịch bão hòa còn dư 16 g muối dưới đáy"
        ],
        "en": [
          "Supersaturated solution crystallizing immediately",
          "Completely insoluble mixture",
          "An unsaturated solution (dissolves completely; ~16 g more can dissolve)",
          "Saturated solution with 16 g excess solid"
        ]
      },
      "ans": 2
    }
  ],
  "k8_b4_saline_09": [
    {
      "q": {
        "vi": "Để pha đúng 100 g dung dịch nước muối sinh lí NaCl 0,9%, cần cân khối lượng NaCl khan và đong lượng nước cất là:",
        "en": "To prepare 100 g of 0.9% NaCl saline, what masses of NaCl and distilled water are needed?"
      },
      "options": {
        "vi": [
          "0,90 g NaCl và 99,10 g (≈ 99,1 mL) nước cất",
          "1,80 g NaCl và 98,20 g nước cất",
          "0,90 g NaCl và 100,00 g nước cất",
          "9,00 g NaCl và 91,00 g nước cất"
        ],
        "en": [
          "0.90 g NaCl and 99.10 g (≈ 99.1 mL) distilled water",
          "1.80 g NaCl and 98.20 g water",
          "0.90 g NaCl and 100.00 g water",
          "9.00 g NaCl and 91.00 g water"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Trước khi xúc 0,90 g NaCl lên mặt kính đồng hồ đặt trên cân điện tử 0,01 g, phải nhấn nút nào?",
        "en": "Before scooping 0.90 g NaCl onto a watch glass on a 0.01 g balance, which button must you press?"
      },
      "options": {
        "vi": [
          "Tắt nguồn cân rồi bật lại sau khi đổ muối",
          "Nhấn nút tăng tốc độ phản ứng",
          "Không cần trừ bì vì mặt kính không có khối lượng",
          "Nút TARE (trừ bì) để đưa màn hình về 0,00 g"
        ],
        "en": [
          "Power-cycle the balance after scooping",
          "Speed toggle",
          "No taring needed since glass is weightless",
          "TARE button to zero out the watch glass mass to 0.00 g"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Công thức tính nồng độ phần trăm (C%) của dung dịch là:",
        "en": "What is the formula for mass percent concentration (C%) of a solution?"
      },
      "options": {
        "vi": [
          "C% = (m_ct / m_dung_môi) × 100%",
          "C% = (m_dd / m_ct) × 100%",
          "C% = (m_ct / m_dd) × 100%",
          "C% = n / V"
        ],
        "en": [
          "C% = (m_solute / m_solvent) × 100%",
          "C% = (m_solution / m_solute) × 100%",
          "C% = (m_solute / m_solution) × 100%",
          "C% = n / V"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Dụng cụ thích hợp nhất để đong chính xác 99,1 mL nước cất trong bài thực hành này là:",
        "en": "Which apparatus best measures 99.1 mL of distilled water in this lab?"
      },
      "options": {
        "vi": [
          "Ống nghiệm nhỏ 10 mL",
          "Ống đong chia vạch 100 mL (đọc đáy mặt khum ngang tầm mắt)",
          "Thìa thủy tinh lấy chất rắn",
          "Mặt kính đồng hồ"
        ],
        "en": [
          "10 mL test tube",
          "100 mL graduated cylinder (reading the bottom of the meniscus at eye level)",
          "Glass spatula",
          "Watch glass"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Nếu quên nhấn TARE mà cộng luôn khối lượng mặt kính đồng hồ, nồng độ NaCl thực tế pha được sẽ:",
        "en": "If you forget to press TARE and include the watch glass mass, the actual NaCl concentration will be:"
      },
      "options": {
        "vi": [
          "Thấp hơn rất nhiều so với 0,9% (hoặc không đủ lượng muối cần thiết)",
          "Không tan được trong nước cất",
          "Vẫn chính xác bằng 0,90%",
          "Cao gấp 10 lần 0,9%"
        ],
        "en": [
          "Much lower than 0.9% (too little salt weighed)",
          "Insoluble in water",
          "Still exactly 0.90%",
          "Ten times higher than 0.9%"
        ]
      },
      "ans": 0
    }
  ],
  "k8_b5_conservation_mass": [
    {
      "q": {
        "vi": "Khi đổ dung dịch BaCl₂ vào dung dịch Na₂SO₄ trong bình đặt trên cân điện tử, số chỉ khối lượng m₂ so với m₁ trước phản ứng là:",
        "en": "When mixing BaCl₂ and Na₂SO₄ solutions on an electronic balance, how does final mass m₂ compare to initial mass m₁?"
      },
      "options": {
        "vi": [
          "m₂ < m₁ vì dung dịch loãng bớt",
          "m₂ = 0 g sau khi kết tủa lắng xuống",
          "m₂ > m₁ vì tạo thêm chất rắn kết tủa nặng hơn",
          "m₂ = m₁ (tổng khối lượng không đổi dù tạo kết tủa trắng BaSO₄↓)"
        ],
        "en": [
          "m₂ < m₁ as ions leave solution",
          "m₂ drops to 0 g",
          "m₂ > m₁ because solid precipitate is heavier",
          "m₂ = m₁ (total mass stays constant despite white BaSO₄↓ forming)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Biểu thức toán học của Định luật bảo toàn khối lượng cho phản ứng A + B → C + D là:",
        "en": "Which equation expresses the Law of Conservation of Mass for A + B → C + D?"
      },
      "options": {
        "vi": [
          "m_A × m_B = m_C × m_D",
          "n_A + n_B = n_C + n_D",
          "m_A + m_B = m_C + m_D",
          "m_A + m_B > m_C + m_D"
        ],
        "en": [
          "m_A × m_B = m_C × m_D",
          "n_A + n_B = n_C + n_D",
          "m_A + m_B = m_C + m_D",
          "m_A + m_B > m_C + m_D"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao bản chất của phản ứng hóa học luôn bảo toàn tổng khối lượng các chất?",
        "en": "Why is total mass always conserved in any chemical reaction?"
      },
      "options": {
        "vi": [
          "Vì số lượng phân tử luôn không đổi",
          "Vì nhiệt độ hệ luôn giữ ở 25 °C",
          "Vì số lượng nguyên tử của mỗi nguyên tố trước và sau phản ứng được giữ nguyên, chỉ thay đổi liên kết",
          "Vì thể tích các chất luôn không đổi"
        ],
        "en": [
          "Molecule counts never change",
          "Temperature always remains 25 °C",
          "The number of atoms of each element stays identical; only bonds rearrange",
          "Total volume never changes"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Nếu làm thí nghiệm bảo toàn khối lượng bằng phản ứng tạo khí (như CaCO₃ + HCl) trong cốc hở miệng, số chỉ cân sẽ:",
        "en": "If you test mass conservation with a gas-evolving reaction (CaCO₃ + HCl) in an open beaker, the scale reading will:"
      },
      "options": {
        "vi": [
          "Giảm đi đúng bằng khối lượng khí CO₂ bay thoát ra ngoài không khí",
          "Tăng thêm do khí đẩy xuống đĩa cân",
          "Luôn không đổi dù không đậy nút",
          "Bằng không ngay lập tức"
        ],
        "en": [
          "Decrease by the exact mass of escaping CO₂ gas",
          "Increase as gas pushes downward",
          "Stay constant even unsealed",
          "Drop to zero immediately"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Cho 20,8 g BaCl₂ phản ứng vừa đủ với 14,2 g Na₂SO₄ thu được 23,3 g BaSO₄↓. Khối lượng NaCl tạo thành là:",
        "en": "If 20.8 g BaCl₂ reacts completely with 14.2 g Na₂SO₄ forming 23.3 g BaSO₄↓, what mass of NaCl forms?"
      },
      "options": {
        "vi": [
          "9,1 g",
          "23,3 g",
          "35,0 g",
          "11,7 g"
        ],
        "en": [
          "9.1 g",
          "23.3 g",
          "35.0 g",
          "11.7 g"
        ]
      },
      "ans": 3
    }
  ],
  "k8_b7_rate_conc": [
    {
      "q": {
        "vi": "Khi thả hai mẩu Zn giống hệt nhau vào cốc đựng HCl 2 M và cốc đựng HCl 0,5 M, hiện tượng đúng là:",
        "en": "Dropping identical Zn pieces into 2 M HCl vs 0.5 M HCl produces:"
      },
      "options": {
        "vi": [
          "Chỉ có cốc 0,5 M xảy ra phản ứng",
          "Cốc HCl 2 M sủi bọt khí H₂ mạnh hơn và viên Zn tan hết nhanh hơn",
          "Cốc HCl 0,5 M sủi bọt nhanh hơn vì nhiều nước hơn",
          "Cả hai cốc sủi bọt với tốc độ hệt nhau"
        ],
        "en": [
          "Only 0.5 M HCl reacts",
          "2 M HCl fizzes much faster and dissolves Zn sooner",
          "0.5 M HCl fizzes faster due to more water",
          "Both fizz at identical rates"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Trong thí nghiệm khảo sát ảnh hưởng của nồng độ đến tốc độ phản ứng, yếu tố nào PHẢI được giữ không đổi (biến kiểm soát)?",
        "en": "When testing the effect of concentration on reaction rate, which variables must be kept constant?"
      },
      "options": {
        "vi": [
          "Thay đổi cả nồng độ lẫn nhiệt độ cùng lúc",
          "Chỉ cần giữ nguyên hình dạng nhãn chai",
          "Khối lượng, kích thước mẩu kim loại, thể tích dung dịch và nhiệt độ",
          "Dùng Zn ở cốc 1 và Cu ở cốc 2"
        ],
        "en": [
          "Change both concentration and temperature together",
          "Only the bottle label",
          "Metal mass, piece size, solution volume, and temperature",
          "Use Zn in beaker 1 and Cu in beaker 2"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Giải thích ở mức độ hạt vì sao tăng nồng độ acid làm tăng tốc độ phản ứng:",
        "en": "At the particle level, why does higher acid concentration speed up the reaction?"
      },
      "options": {
        "vi": [
          "Nồng độ cao làm giảm khối lượng nguyên tử Zn",
          "Tăng nồng độ làm biến đổi bản chất khí sinh ra",
          "Các phân tử đứng yên không chuyển động",
          "Mật độ hạt chất phản ứng trong một đơn vị thể tích tăng, làm tăng tần số va chạm hiệu quả"
        ],
        "en": [
          "Higher concentration reduces Zn atomic mass",
          "It changes the identity of the gas",
          "Molecules stop moving",
          "More reactant particles per unit volume increases effective collision frequency"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Công cụ nào trên bàn thí nghiệm giúp so sánh định lượng thời gian tan hết giữa hai nồng độ?",
        "en": "Which lab tool quantitatively compares total dissolution times between the two concentrations?"
      },
      "options": {
        "vi": [
          "Đồng hồ bấm giờ điện tử (Stopwatch)",
          "Nhiệt kế cồn",
          "Kính lọc Cobalt",
          "Nam châm thanh"
        ],
        "en": [
          "Digital stopwatch",
          "Alcohol thermometer",
          "Cobalt filter glass",
          "Bar magnet"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình phản ứng xảy ra khi cho Zn tác dụng với dung dịch HCl là:",
        "en": "What is the balanced equation for Zn reacting with HCl?"
      },
      "options": {
        "vi": [
          "Zn + 2HCl → ZnH₂ + Cl₂↑",
          "Zn + 2HCl → ZnCl₂ + H₂↑",
          "Zn + HCl → ZnCl + H₂↑",
          "2Zn + 2HCl → 2ZnCl + H₂↑"
        ],
        "en": [
          "Zn + 2HCl → ZnH₂ + Cl₂↑",
          "Zn + 2HCl → ZnCl₂ + H₂↑",
          "Zn + HCl → ZnCl + H₂↑",
          "2Zn + 2HCl → 2ZnCl + H₂↑"
        ]
      },
      "ans": 1
    }
  ],
  "k8_b7_rate_temp": [
    {
      "q": {
        "vi": "Khi thả viên sủi Vitamin C giống hệt nhau vào cốc nước nóng (~65 °C) và cốc nước lạnh (~25 °C), kết quả là:",
        "en": "Dropping identical effervescent Vitamin C tablets into hot (~65 °C) vs cold (~25 °C) water gives:"
      },
      "options": {
        "vi": [
          "Viên sủi trong cốc nước nóng sủi bọt mãnh liệt và tan hết nhanh hơn rõ rệt",
          "Viên sủi không phản ứng trong nước nóng",
          "Thời gian tan ở hai cốc hoàn toàn bằng nhau",
          "Viên sủi trong cốc nước lạnh tan nhanh hơn"
        ],
        "en": [
          "The tablet in hot water fizzes vigorously and dissolves much faster",
          "No reaction occurs in hot water",
          "Both dissolve in the exact same time",
          "The tablet dissolves faster in cold water"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Tại sao tăng nhiệt độ lại làm tăng tốc độ phản ứng hóa học?",
        "en": "Why does increasing temperature accelerate chemical reactions?"
      },
      "options": {
        "vi": [
          "Nhiệt độ cao làm giảm số lượng phân tử nước",
          "Nhiệt độ làm biến đổi công thức hóa học của viên sủi",
          "Nước nóng hòa tan hết khí CO₂ không cho thoát ra",
          "Các hạt chuyển động nhanh hơn, tăng cả số lần va chạm và tỉ lệ va chạm đủ năng lượng hoạt hóa"
        ],
        "en": [
          "High temperature reduces water molecule count",
          "Heat alters the tablet formula",
          "Hot water traps all CO₂",
          "Particles move faster, increasing collision frequency and the fraction exceeding activation energy"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Ứng dụng thực tiễn nào sau đây vận dụng nguyên lí giảm nhiệt độ để làm CHẬM tốc độ phản ứng?",
        "en": "Which everyday application lowers temperature to SLOW down chemical reactions?"
      },
      "options": {
        "vi": [
          "Bảo quản thực phẩm trong tủ lạnh để làm chậm quá trình ôi thiu",
          "Thổi thêm không khí vào bếp than đang cháy",
          "Ninh xương trong nồi áp suất",
          "Cắt nhỏ củi trước khi nhóm lửa"
        ],
        "en": [
          "Refrigerating food to slow spoilage",
          "Blowing air into burning charcoal",
          "Pressure-cooking broth",
          "Chopping firewood into smaller pieces"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khí thoát ra tạo bọt mạnh khi thả viên sủi Vitamin C (chứa citric acid + NaHCO₃) vào nước là:",
        "en": "What gas causes vigorous fizzing when an effervescent tablet (citric acid + NaHCO₃) enters water?"
      },
      "options": {
        "vi": [
          "Khí H₂",
          "Khí CO₂",
          "Khí NH₃",
          "Khí Cl₂"
        ],
        "en": [
          "H₂ gas",
          "CO₂ gas",
          "NH₃ gas",
          "Cl₂ gas"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Để thí nghiệm so sánh nhiệt độ đạt độ tin cậy khoa học, cần giữ cố định đại lượng nào?",
        "en": "For a fair temperature-rate test, which variables must stay identical?"
      },
      "options": {
        "vi": [
          "Cùng thể tích nước (100 mL) và cùng kích thước, khối lượng viên sủi ở cả hai cốc",
          "Không cần đo nhiệt độ hai cốc",
          "Bẻ nhỏ viên ở cốc lạnh và để nguyên viên ở cốc nóng",
          "Một cốc dùng nước cất, một cốc dùng giấm ăn"
        ],
        "en": [
          "Equal water volume (100 mL) and identical whole tablet size/mass in both beakers",
          "Skip measuring temperature",
          "Crush the cold tablet only",
          "Use water in one and vinegar in the other"
        ]
      },
      "ans": 0
    }
  ],
  "k8_b7_rate_surface": [
    {
      "q": {
        "vi": "Cho hai mẫu CaCO₃ cùng khối lượng (1,0 g): dạng bột mịn và dạng viên lớn vào cùng lượng HCl 0,5 M. Mẫu nào phản ứng nhanh hơn?",
        "en": "Reacting equal 1.0 g masses of powdered vs lump CaCO₃ with equal 0.5 M HCl, which reacts faster?"
      },
      "options": {
        "vi": [
          "CaCO₃ dạng viên lớn phản ứng nhanh hơn vì chắc hơn",
          "Chỉ có dạng viên mới tác dụng với HCl",
          "Hai mẫu phản ứng với tốc độ như nhau vì cùng khối lượng",
          "CaCO₃ dạng bột mịn sủi bọt khí CO₂ dữ dội và tan hết nhanh hơn nhiều"
        ],
        "en": [
          "Lump CaCO₃ reacts faster",
          "Only lumps react with HCl",
          "Both react at equal rates since masses match",
          "Powdered CaCO₃ fizzes vigorously and finishes much faster"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nguyên nhân chính giúp nghiền nhỏ chất rắn làm tăng tốc độ phản ứng dị thể là:",
        "en": "Why does grinding a solid speed up heterogeneous reactions?"
      },
      "options": {
        "vi": [
          "Làm tăng mạnh tổng diện tích bề mặt tiếp xúc giữa chất rắn và dung dịch acid",
          "Tạo thêm chất xúc tác mới",
          "Làm tăng nồng độ dung dịch HCl ban đầu",
          "Làm tăng khối lượng mol của CaCO₃"
        ],
        "en": [
          "It dramatically increases the total surface area contacting the acid",
          "It creates a new catalyst",
          "It increases initial HCl molarity",
          "It raises the molar mass of CaCO₃"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Nếu dùng cùng khối lượng CaCO₃ và dư HCl, tổng thể tích khí CO₂ thu được cuối cùng giữa dạng bột và dạng viên sẽ:",
        "en": "With equal masses of CaCO₃ and excess HCl, how does final total CO₂ volume compare between powder and lumps?"
      },
      "options": {
        "vi": [
          "Dạng bột không sinh ra CO₂",
          "Bằng nhau (chỉ khác nhau về tốc độ thoát khí nhanh hay chậm)",
          "Dạng bột sinh gấp đôi lượng khí CO₂",
          "Dạng viên sinh nhiều khí CO₂ hơn"
        ],
        "en": [
          "Powder produces no CO₂",
          "Equal (only the evolution rate differs)",
          "Powder produces twice as much CO₂",
          "Lumps produce more CO₂"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Phương trình hóa học của phản ứng giữa đá vôi (CaCO₃) và dung dịch HCl là:",
        "en": "What is the balanced equation between limestone (CaCO₃) and HCl?"
      },
      "options": {
        "vi": [
          "CaCO₃ + 2HCl → CaO + Cl₂ + H₂O",
          "CaCO₃ + HCl → CaCl + HCO₃",
          "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑",
          "2CaCO₃ + 2HCl → 2CaCl + 2CO₂ + H₂"
        ],
        "en": [
          "CaCO₃ + 2HCl → CaO + Cl₂ + H₂O",
          "CaCO₃ + HCl → CaCl + HCO₃",
          "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑",
          "2CaCO₃ + 2HCl → 2CaCl + 2CO₂ + H₂"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Ví dụ thực tế nào ứng dụng tăng diện tích bề mặt để tăng tốc độ phản ứng?",
        "en": "Which practical example uses increased surface area to accelerate a reaction?"
      },
      "options": {
        "vi": [
          "Bôi sơn lên cổng sắt để chống gỉ",
          "Giữ thực phẩm trong ngăn đông",
          "Đậy kín nắp chai nước giải khát có gas",
          "Chẻ nhỏ củi trước khi đốt và nhai kỹ thức ăn trước khi nuốt"
        ],
        "en": [
          "Painting iron gates against rust",
          "Freezing food",
          "Capping soda bottles tightly",
          "Splitting firewood and chewing food thoroughly"
        ]
      },
      "ans": 3
    }
  ],
  "k8_b7_rate_catalyst": [
    {
      "q": {
        "vi": "Khi thêm một ít bột MnO₂ đen vào ống nghiệm chứa dung dịch H₂O₂ (oxygen già), hiện tượng đúng bản chất hóa học là:",
        "en": "Adding a pinch of black MnO₂ powder to aqueous H₂O₂ produces which scientifically accurate phenomenon?"
      },
      "options": {
        "vi": [
          "Tạo cột khói trắng dày đặc bốc ra ngoài",
          "Bột MnO₂ tan hết tạo dung dịch màu tím",
          "Dung dịch đóng băng tỏa lạnh",
          "Sủi bọt khí không màu O₂ rất mạnh trong dung dịch (không tạo khói trắng đặc)"
        ],
        "en": [
          "A thick column of white smoke",
          "MnO₂ dissolves into a purple liquid",
          "The solution freezes",
          "Vigorous colorless O₂ gas bubbling in solution (not dense white smoke)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Đưa que đóm còn tàn đỏ vào miệng ống nghiệm đang phân hủy H₂O₂ có MnO₂ sẽ thấy:",
        "en": "Holding a glowing wooden splint at the mouth of the decomposing H₂O₂ + MnO₂ tube causes:"
      },
      "options": {
        "vi": [
          "Que đóm bùng cháy sáng rực chứng tỏ khí sinh ra là O₂",
          "Que đóm chuyển sang màu tím",
          "Nghe tiếng nổ chói tai \"póp\" màu xanh",
          "Que đóm tắt phụt ngay lập tức"
        ],
        "en": [
          "The glowing splint bursts brightly into flame, confirming O₂",
          "The splint turns purple",
          "A loud blue pop explosion",
          "The splint goes out immediately"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng phân hủy H₂O₂ có xúc tác MnO₂ là:",
        "en": "What is the balanced equation for MnO₂-catalyzed H₂O₂ decomposition?"
      },
      "options": {
        "vi": [
          "H₂O₂ + MnO₂ → MnO₄ + H₂↑",
          "2H₂O₂ —(MnO₂)→ 2H₂O + O₂↑",
          "H₂O₂ → H₂O + O",
          "2H₂O₂ → 2H₂↑ + 2O₂↑"
        ],
        "en": [
          "H₂O₂ + MnO₂ → MnO₄ + H₂↑",
          "2H₂O₂ —(MnO₂)→ 2H₂O + O₂↑",
          "H₂O₂ → H₂O + O",
          "2H₂O₂ → 2H₂↑ + 2O₂↑"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Sau khi phản ứng phân hủy H₂O₂ kết thúc hoàn toàn, khối lượng và bản chất hóa học của chất xúc tác MnO₂ như thế nào?",
        "en": "Once H₂O₂ decomposition finishes, what happens to the mass and chemical identity of catalyst MnO₂?"
      },
      "options": {
        "vi": [
          "Không bị tiêu hao về khối lượng và giữ nguyên bản chất hóa học",
          "Tăng khối lượng lên gấp đôi",
          "Bị tiêu hao hết chuyển thành nước",
          "Biến thành khí O₂ bay đi"
        ],
        "en": [
          "Unchanged in mass and chemical identity",
          "Doubles in mass",
          "Consumed into water",
          "Turns into O₂ gas"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vai trò của ống nghiệm chứa H₂O₂ không thêm MnO₂ đặt cạnh ống có MnO₂ là gì?",
        "en": "What is the purpose of a second tube containing H₂O₂ without MnO₂ alongside the catalyzed tube?"
      },
      "options": {
        "vi": [
          "Để pha loãng MnO₂ sau thí nghiệm",
          "Để thu khí H₂ bay sang",
          "Để làm mát ống nghiệm có MnO₂",
          "Làm mẫu đối chứng để chứng minh H₂O₂ tự phân hủy rất chậm khi thiếu xúc tác"
        ],
        "en": [
          "To dilute MnO₂ afterward",
          "To collect H₂ gas",
          "To cool the catalyzed tube",
          "Serves as a control showing H₂O₂ decomposes very slowly without a catalyst"
        ]
      },
      "ans": 3
    }
  ],
  "k8_b8_hcl_props": [
    {
      "q": {
        "vi": "Khi nhỏ dung dịch HCl lên mẩu giấy quỳ tím, màu sắc của giấy quỳ biến đổi thế nào?",
        "en": "When dropping HCl onto purple litmus paper, how does its color change?"
      },
      "options": {
        "vi": [
          "Chuyển sang màu đỏ (chứng tỏ môi trường acid)",
          "Mất màu trắng hoàn toàn ngay lập tức",
          "Chuyển sang màu xanh lam",
          "Giữ nguyên màu tím"
        ],
        "en": [
          "Turns red (indicating an acidic medium)",
          "Bleaches completely white instantly",
          "Turns blue",
          "Stays purple"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Cho mẩu kim loại Zn hoặc Fe vào dung dịch HCl loãng, hiện tượng chung quan sát được là:",
        "en": "Adding Zn or Fe to dilute HCl produces which common observation?"
      },
      "options": {
        "vi": [
          "Xuất hiện kết tủa đỏ gạch bám quanh kim loại",
          "Kim loại tan dần và có bọt khí không màu H₂ thoát ra",
          "Tạo khí màu vàng lục mùi sốc",
          "Kim loại không phản ứng ở mọi điều kiện"
        ],
        "en": [
          "Brick-red precipitate coats the metal",
          "The metal dissolves with colorless H₂ gas bubbles",
          "Yellow-green pungent gas evolves",
          "No reaction occurs"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Tại sao kim loại đồng (Cu) không sủi bọt khí khi cho vào dung dịch HCl loãng?",
        "en": "Why does copper (Cu) produce no bubbles in dilute HCl?"
      },
      "options": {
        "vi": [
          "Vì Cu đứng sau H trong dãy hoạt động hóa học của kim loại nên không đẩy được H₂",
          "Vì Cu tan tạo dung dịch không khí",
          "Vì dung dịch HCl không dẫn điện",
          "Vì Cu là phi kim không phản ứng với acid"
        ],
        "en": [
          "Cu lies below H in the reactivity series and cannot displace H₂",
          "Cu dissolves silently without gas",
          "HCl does not conduct electricity",
          "Cu is a nonmetal"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học đúng giữa sắt (Fe) và dung dịch HCl loãng là:",
        "en": "Which equation correctly represents Fe reacting with dilute HCl?"
      },
      "options": {
        "vi": [
          "2Fe + 6HCl → 2FeCl₃ + 3H₂↑",
          "Fe + HCl → FeCl + H↑",
          "Fe + 2HCl → FeO + Cl₂ + H₂",
          "Fe + 2HCl → FeCl₂ + H₂↑"
        ],
        "en": [
          "2Fe + 6HCl → 2FeCl₃ + 3H₂↑",
          "Fe + HCl → FeCl + H↑",
          "Fe + 2HCl → FeO + Cl₂ + H₂",
          "Fe + 2HCl → FeCl₂ + H₂↑"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Dung dịch thu được sau khi Fe phản ứng hoàn toàn với dung dịch HCl có màu gì?",
        "en": "What color is the resulting solution after Fe reacts with dilute HCl?"
      },
      "options": {
        "vi": [
          "Màu xanh lục nhạt (ion Fe²⁺ trong FeCl₂)",
          "Màu xanh lam đậm",
          "Màu nâu đỏ đậm (ion Fe³⁺)",
          "Màu tím hồng"
        ],
        "en": [
          "Pale green (Fe²⁺ in FeCl₂)",
          "Deep royal blue",
          "Dark reddish-brown (Fe³⁺)",
          "Violet-pink"
        ]
      },
      "ans": 0
    }
  ],
  "k8_b9_base_props": [
    {
      "q": {
        "vi": "Khi nhỏ dung dịch NaOH vào giấy quỳ tím và vào dung dịch phenolphthalein không màu, màu sắc lần lượt là:",
        "en": "Adding NaOH solution to purple litmus paper and colorless phenolphthalein turns them:"
      },
      "options": {
        "vi": [
          "Quỳ tím hóa đỏ; phenolphthalein hóa vàng",
          "Quỳ tím hóa hồng; phenolphthalein không đổi màu",
          "Cả hai đều không đổi màu",
          "Quỳ tím hóa xanh; phenolphthalein hóa hồng cánh sen"
        ],
        "en": [
          "Litmus turns red; phenolphthalein turns yellow",
          "Litmus turns pink; phenolphthalein stays clear",
          "Neither changes color",
          "Litmus turns blue; phenolphthalein turns magenta-pink"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nhỏ từ từ dung dịch HCl vào dung dịch NaOH đang có màu hồng của phenolphthalein, hiện tượng xảy ra là:",
        "en": "Adding HCl dropwise into pink NaOH + phenolphthalein solution causes:"
      },
      "options": {
        "vi": [
          "Màu hồng nhạt dần rồi mất màu hoàn toàn thành không màu khi phản ứng trung hòa kết thúc",
          "Sủi bọt khí CO₂ dữ dội",
          "Xuất hiện kết tủa trắng dày đặc",
          "Màu hồng chuyển sang xanh lam đậm"
        ],
        "en": [
          "The pink color fades and turns colorless once neutralization is complete",
          "Vigorous CO₂ bubbles appear",
          "Thick white precipitate forms",
          "Pink turns deep blue"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phản ứng giữa acid HCl và base NaOH tạo thành muối và nước được gọi là phản ứng gì?",
        "en": "What is the reaction between acid HCl and base NaOH forming salt and water called?"
      },
      "options": {
        "vi": [
          "Phản ứng phân hủy nhiệt",
          "Phản ứng trung hòa: NaOH + HCl → NaCl + H₂O",
          "Phản ứng thế kim loại",
          "Phản ứng trùng hợp"
        ],
        "en": [
          "Thermal decomposition",
          "Neutralization reaction: NaOH + HCl → NaCl + H₂O",
          "Metal displacement",
          "Polymerization"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Base nào sau đây tan tốt trong nước tạo dung dịch kiềm làm đổi màu chỉ thị rõ rệt?",
        "en": "Which of the following bases is water-soluble (an alkali) and clearly changes indicators?"
      },
      "options": {
        "vi": [
          "NaOH, KOH, Ca(OH)₂, Ba(OH)₂",
          "Mg(OH)₂ và Al(OH)₃",
          "Cu(OH)₂ và Fe(OH)₃",
          "Fe(OH)₂ và Zn(OH)₂"
        ],
        "en": [
          "NaOH, KOH, Ca(OH)₂, Ba(OH)₂",
          "Mg(OH)₂ and Al(OH)₃",
          "Cu(OH)₂ and Fe(OH)₃",
          "Fe(OH)₂ and Zn(OH)₂"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vì sao khi làm thí nghiệm với dung dịch kiềm đặc (NaOH, KOH) cần đeo kính bảo hộ và tránh dính vào da?",
        "en": "Why must you wear goggles and avoid skin contact with NaOH/KOH solutions?"
      },
      "options": {
        "vi": [
          "Kiềm dễ bốc cháy trong không khí",
          "Kiềm có tính phóng xạ mạnh",
          "Kiềm tỏa khí độc màu tím",
          "Kiềm có tính ăn mòn da và gây tổn thương nghiêm trọng cho mắt (biểu tượng GHS ăn mòn)"
        ],
        "en": [
          "Alkalis spontaneously ignite in air",
          "Alkalis are radioactive",
          "Alkalis emit purple toxic gas",
          "Alkalis are corrosive to skin and severely damage eyes (GHS corrosive)"
        ]
      },
      "ans": 3
    }
  ],
  "k8_b9_ph_paper": [
    {
      "q": {
        "vi": "Cách thao tác chuẩn khi đo pH bằng giấy chỉ thị vạn năng (pH 1–14) là:",
        "en": "What is the proper procedure for measuring pH with universal indicator paper (pH 1–14)?"
      },
      "options": {
        "vi": [
          "Dùng đũa thủy tinh hoặc ống hút nhỏ 1 giọt mẫu lên mẩu giấy trên mặt kính rồi so ngay với thang màu chuẩn 1–14",
          "Đun nóng mẩu giấy pH trên đèn cồn trước khi đo",
          "Rửa mẩu giấy bằng HCl trước khi chấm mẫu",
          "Nhúng cả tập giấy pH vào lọ hóa chất gốc"
        ],
        "en": [
          "Place one drop of sample onto a strip on a watch glass and compare immediately against the pH 1–14 color chart",
          "Heat the strip over a spirit lamp first",
          "Pre-rinse the strip in HCl",
          "Dip the entire booklet into the reagent bottle"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Mẩu giấy chỉ thị pH chuyển sang màu đỏ cam (pH ≈ 2–3) khi chấm dung dịch nào sau đây?",
        "en": "Universal pH paper turns red-orange (pH ≈ 2–3) with which sample?"
      },
      "options": {
        "vi": [
          "Nước vôi trong Ca(OH)₂",
          "Nước cất tinh khiết",
          "Dung dịch NaOH 0,1 M",
          "Giấm ăn (CH₃COOH) hoặc nước chanh / nước ngọt có gas"
        ],
        "en": [
          "Limewater Ca(OH)₂",
          "Pure distilled water",
          "0.1 M NaOH solution",
          "Vinegar (CH₃COOH), lemon juice, or carbonated soda"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Dung dịch có pH > 7 làm giấy chỉ thị vạn năng chuyển sang gam màu nào trên thang chuẩn?",
        "en": "Solutions with pH > 7 shift universal indicator paper into which color range?"
      },
      "options": {
        "vi": [
          "Vàng tươi đồng nhất cho mọi giá trị pH > 7",
          "Đỏ đậm → Da cam",
          "Xanh lục lam → Xanh dương → Tím sẫm (tùy độ kiềm mạnh dần)",
          "Không màu trong suốt"
        ],
        "en": [
          "Uniform bright yellow for all pH > 7",
          "Deep red → Orange",
          "Teal-green → Blue → Deep violet (increasing alkalinity)",
          "Colorless transparent"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Môi trường trung tính (như nước cất ở 25 °C) có giá trị pH bằng:",
        "en": "A neutral medium (such as distilled water at 25 °C) has a pH of:"
      },
      "options": {
        "vi": [
          "pH = 1",
          "pH = 4",
          "pH = 7",
          "pH = 14"
        ],
        "en": [
          "pH = 1",
          "pH = 4",
          "pH = 7",
          "pH = 14"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Đất trồng bị chua (pH ≈ 4,5) thường được nông dân bón chất nào sau đây để tăng pH về gần trung tính?",
        "en": "Which substance do farmers apply to acidic soil (pH ≈ 4.5) to raise its pH toward neutral?"
      },
      "options": {
        "vi": [
          "Vôi bột (CaO hoặc Ca(OH)₂ / CaCO₃)",
          "Lưu huỳnh bột (S)",
          "Giấm ăn",
          "Dung dịch HCl loãng"
        ],
        "en": [
          "Agricultural lime (CaO, Ca(OH)₂, or CaCO₃)",
          "Sulfur powder (S)",
          "Vinegar",
          "Dilute HCl"
        ]
      },
      "ans": 0
    }
  ],
  "k8_b10_acid_oxide": [
    {
      "q": {
        "vi": "Khi sục từ từ khí CO₂ vào ống nghiệm chứa dung dịch nước vôi trong Ca(OH)₂, hiện tượng quan sát được là:",
        "en": "Bubbling CO₂ gas slowly into clear limewater Ca(OH)₂ produces:"
      },
      "options": {
        "vi": [
          "Dung dịch vẩn đục màu trắng do tạo kết tủa CaCO₃↓ không tan",
          "Dung dịch chuyển màu xanh lam trong suốt",
          "Xuất hiện kết tủa màu nâu đỏ",
          "Khí chuyển màu vàng lục"
        ],
        "en": [
          "The solution turns milky white due to insoluble CaCO₃↓ precipitate",
          "Clear royal-blue solution",
          "Reddish-brown precipitate",
          "Yellow-green gas"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học đặc trưng dùng để nhận biết khí CO₂ bằng nước vôi trong là:",
        "en": "What is the characteristic equation for testing CO₂ with limewater?"
      },
      "options": {
        "vi": [
          "CO₂ + Ca(OH)₂ → CaO + H₂CO₃",
          "CO₂ + 2Ca(OH)₂ → 2CaCO₃ + H₂",
          "CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O",
          "2CO₂ + Ca(OH)₂ → CaC₂ + 2H₂O"
        ],
        "en": [
          "CO₂ + Ca(OH)₂ → CaO + H₂CO₃",
          "CO₂ + 2Ca(OH)₂ → 2CaCO₃ + H₂",
          "CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O",
          "2CO₂ + Ca(OH)₂ → CaC₂ + 2H₂O"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Trong sơ đồ điều chế CO₂ từ CaCO₃ + HCl, ống nghiệm phản ứng trên giá sắt phải lắp ở tư thế nào?",
        "en": "When generating CO₂ from CaCO₃ + HCl on a retort stand, how should the reaction tube be clamped?"
      },
      "options": {
        "vi": [
          "Nằm ngang hoàn toàn song song mặt bàn",
          "Đun sôi thật mạnh trên đèn cồn",
          "Gần thẳng đứng (nghiêng rất nhẹ) để dung dịch HCl không tràn vào ống dẫn khí",
          "Chúc ngược miệng ống nghiệm xuống dưới"
        ],
        "en": [
          "Completely horizontal",
          "Boiled vigorously over a spirit lamp",
          "Nearly upright so liquid HCl cannot spill into the delivery tube",
          "Inverted mouth downward"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Nếu tiếp tục sục dư khí CO₂ thật lâu vào dung dịch đã vẩn đục CaCO₃, hiện tượng gì xảy ra tiếp theo?",
        "en": "If excess CO₂ continues bubbling through the milky CaCO₃ suspension, what happens next?"
      },
      "options": {
        "vi": [
          "Dung dịch đông đặc thành khối rắn",
          "Phát nổ mạnh",
          "Kết tủa chuyển sang màu đen",
          "Kết tủa CaCO₃ tan dần trở lại tạo dung dịch trong suốt Ca(HCO₃)₂"
        ],
        "en": [
          "Solution solidifies",
          "Violent explosion",
          "Precipitate turns black",
          "The CaCO₃ precipitate redissolves into clear soluble Ca(HCO₃)₂"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "CO₂ thuộc loại oxide nào vì tác dụng được với dung dịch base tạo muối và nước?",
        "en": "CO₂ is classified as what type of oxide because it reacts with bases to form salt and water?"
      },
      "options": {
        "vi": [
          "Oxide acid (acidic oxide)",
          "Oxide base (basic oxide)",
          "Oxide trung tính (không tạo muối)",
          "Oxide lưỡng tính"
        ],
        "en": [
          "Acidic oxide",
          "Basic oxide",
          "Neutral oxide",
          "Amphoteric oxide"
        ]
      },
      "ans": 0
    }
  ],
  "k8_b10_basic_oxide": [
    {
      "q": {
        "vi": "Khi cho bột CuO màu đen vào dung dịch H₂SO₄ loãng (lắc nhẹ hoặc hơ ấm), hiện tượng quan sát được là:",
        "en": "Adding black CuO powder to dilute H₂SO₄ (with gentle swirling or warming) produces:"
      },
      "options": {
        "vi": [
          "Tạo kết tủa trắng lắng xuống đáy",
          "Bột CuO màu đen tan dần tạo dung dịch màu xanh lam trong suốt (CuSO₄)",
          "Sủi bọt khí H₂ dữ dội và tạo dung dịch không màu",
          "Bột CuO chuyển sang màu đỏ gạch không tan"
        ],
        "en": [
          "White precipitate settles",
          "Black CuO dissolves into a clear blue solution (CuSO₄)",
          "Vigorous H₂ bubbles and colorless liquid",
          "CuO turns insoluble brick-red"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Phương trình hóa học đúng của phản ứng giữa CuO và dung dịch H₂SO₄ loãng là:",
        "en": "What is the balanced equation between CuO and dilute H₂SO₄?"
      },
      "options": {
        "vi": [
          "Cu₂O + H₂SO₄ → 2CuSO₄ + H₂O",
          "CuO + H₂SO₄ → CuSO₄ + H₂↑",
          "CuO + H₂SO₄ → CuSO₄ + H₂O",
          "CuO + 2H₂SO₄ → Cu(HSO₄)₂ + H₂↑"
        ],
        "en": [
          "Cu₂O + H₂SO₄ → 2CuSO₄ + H₂O",
          "CuO + H₂SO₄ → CuSO₄ + H₂↑",
          "CuO + H₂SO₄ → CuSO₄ + H₂O",
          "CuO + 2H₂SO₄ → Cu(HSO₄)₂ + H₂↑"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao phản ứng CuO + H₂SO₄ loãng KHÔNG tạo ra bọt khí như khi cho Zn tác dụng với H₂SO₄ loãng?",
        "en": "Why does CuO + dilute H₂SO₄ produce NO gas bubbles unlike Zn + dilute H₂SO₄?"
      },
      "options": {
        "vi": [
          "Vì khí H₂ bị CuO hấp thụ toàn bộ",
          "Vì CuO là kim loại đứng sau H",
          "Vì H₂SO₄ loãng không chứa nguyên tố hydrogen",
          "Vì phản ứng giữa oxide base và acid chỉ tạo muối và nước (H₂O), không giải phóng khí H₂"
        ],
        "en": [
          "CuO absorbs all H₂ gas",
          "CuO is a metal below H",
          "Dilute H₂SO₄ contains no hydrogen",
          "Basic oxide + acid yields only salt and water (H₂O), not H₂ gas"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Cặp chất nào sau đây gồm toàn các oxide base (tác dụng với dung dịch acid tạo muối và nước)?",
        "en": "Which pair consists solely of basic oxides?"
      },
      "options": {
        "vi": [
          "CuO và CaO (hoặc Fe₂O₃, MgO)",
          "CO và NO",
          "P₂O₅ và N₂O₅",
          "CO₂ và SO₂"
        ],
        "en": [
          "CuO and CaO (or Fe₂O₃, MgO)",
          "CO and NO",
          "P₂O₅ and N₂O₅",
          "CO₂ and SO₂"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi cho vôi sống (CaO) vào nước có nhỏ vài giọt phenolphthalein, hiện tượng xảy ra là:",
        "en": "Dropping quicklime (CaO) into water containing phenolphthalein causes:"
      },
      "options": {
        "vi": [
          "Không có phản ứng nào xảy ra",
          "Tỏa nhiệt mạnh và dung dịch chuyển sang màu hồng (tạo base tan Ca(OH)₂)",
          "Thu nhiệt làm nước đóng băng",
          "Dung dịch chuyển màu xanh lam đậm"
        ],
        "en": [
          "No reaction",
          "Strong heat release and solution turns pink (forming soluble Ca(OH)₂)",
          "Endothermic freezing",
          "Solution turns deep blue"
        ]
      },
      "ans": 1
    }
  ],
  "k8_b11_salt_props": [
    {
      "q": {
        "vi": "Khi nhỏ dung dịch AgNO₃ vào dung dịch NaCl, hiện tượng đặc trưng là:",
        "en": "Adding AgNO₃ solution to NaCl solution produces:"
      },
      "options": {
        "vi": [
          "Dung dịch chuyển sang màu xanh lam",
          "Xuất hiện kết tủa nâu đỏ",
          "Sủi bọt khí không màu mùi khai",
          "Xuất hiện kết tủa trắng như váng sữa (AgCl↓)"
        ],
        "en": [
          "Blue solution",
          "Reddish-brown precipitate",
          "Pungent colorless gas",
          "Curdy white precipitate (AgCl↓)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Điều kiện để phản ứng trao đổi giữa hai dung dịch muối (hoặc muối với acid/base) xảy ra được là:",
        "en": "What condition allows a double-displacement reaction in aqueous solution to proceed?"
      },
      "options": {
        "vi": [
          "Sản phẩm tạo thành phải có ít nhất một chất kết tủa, chất khí bay hơi hoặc chất điện li yếu (như H₂O)",
          "Phải đun nóng trên 500 °C",
          "Chỉ xảy ra khi có ánh sáng tử ngoại",
          "Hai chất đầu đều phải không tan trong nước"
        ],
        "en": [
          "At least one product must be a precipitate, a gas, or a weak electrolyte (like H₂O)",
          "Temperature must exceed 500 °C",
          "Requires UV irradiation",
          "Both reactants must be insoluble"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Nhỏ dung dịch H₂SO₄ loãng vào dung dịch BaCl₂ thu được kết tủa trắng nào?",
        "en": "Adding dilute H₂SO₄ to BaCl₂ forms which white precipitate?"
      },
      "options": {
        "vi": [
          "BaCl₂ kết tinh lại",
          "Ba(OH)₂",
          "BaSO₄ (barium sulfate, không tan trong acid mạnh)",
          "HCl rắn"
        ],
        "en": [
          "Recrystallized BaCl₂",
          "Ba(OH)₂",
          "BaSO₄ (barium sulfate, insoluble in strong acids)",
          "Solid HCl"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Cặp dung dịch nào sau đây KHÔNG xảy ra phản ứng hóa học khi trộn lẫn với nhau?",
        "en": "Which pair of aqueous solutions does NOT react when mixed?"
      },
      "options": {
        "vi": [
          "NaCl và KNO₃ (mọi sản phẩm dự kiến đều tan, không tạo khí hay nước)",
          "Na₂CO₃ và HCl",
          "CuSO₄ và NaOH",
          "BaCl₂ và Na₂SO₄"
        ],
        "en": [
          "NaCl and KNO₃ (all possible products are soluble strong electrolytes)",
          "Na₂CO₃ and HCl",
          "CuSO₄ and NaOH",
          "BaCl₂ and Na₂SO₄"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học đúng khi cho dung dịch Na₂CO₃ tác dụng với dung dịch HCl là:",
        "en": "What is the balanced equation for aqueous Na₂CO₃ reacting with HCl?"
      },
      "options": {
        "vi": [
          "Na₂CO₃ + HCl → NaCl + NaOH + CO₂↑",
          "Na₂CO₃ + HCl → NaHCO₃ + Cl₂↑",
          "Na₂CO₃ + 2HCl → 2NaCl + H₂↑ + CO₃",
          "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑"
        ],
        "en": [
          "Na₂CO₃ + HCl → NaCl + NaOH + CO₂↑",
          "Na₂CO₃ + HCl → NaHCO₃ + Cl₂↑",
          "Na₂CO₃ + 2HCl → 2NaCl + H₂↑ + CO₃",
          "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑"
        ]
      },
      "ans": 3
    }
  ],
  "k9_b1_lab_practice": [
    {
      "q": {
        "vi": "Khi lấy hóa chất lỏng bằng ống hút nhỏ giọt (dropper), thao tác an toàn nào sau đây đúng?",
        "en": "Which handling practice is correct when using a glass dropper?"
      },
      "options": {
        "vi": [
          "Dốc ngược ống hút cho chất lỏng ngập đầy quả bóp cao su",
          "Đưa đầu ống hút chạm trực tiếp vào miệng để kiểm tra",
          "Giữ ống hút thẳng đứng, không dốc ngược để hóa chất chảy vào quả bóp cao su và không để đầu ống chạm thành ống nghiệm",
          "Dùng chung một ống hút cho tất cả các lọ acid và base mà không rửa"
        ],
        "en": [
          "Invert the dropper so liquid fills the bulb",
          "Touch the tip to check taste",
          "Hold upright so liquid never enters the rubber bulb and avoid touching tube walls",
          "Reuse one unwashed dropper across acids and bases"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Cách tắt đèn cồn chuẩn an toàn trong phòng thí nghiệm là:",
        "en": "What is the safe way to extinguish a spirit lamp?"
      },
      "options": {
        "vi": [
          "Rót nước lạnh lên bấc đèn đang cháy",
          "Thổi mạnh trực tiếp vào ngọn lửa",
          "Đậy kín nắp thủy tinh chụp lên bấc đèn để cắt nguồn oxygen",
          "Cầm đèn vẫy mạnh trong không khí"
        ],
        "en": [
          "Pour cold water over the wick",
          "Blow strongly at the flame",
          "Place the glass snuffer cap over the wick to cut off oxygen",
          "Wave the lamp in air"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Biểu tượng cảnh báo GHS hình bình hóa chất nhỏ giọt ăn mòn bàn tay và bề mặt kim loại có ý nghĩa gì?",
        "en": "What does the GHS pictogram showing liquid dripping onto a hand and metal surface signify?"
      },
      "options": {
        "vi": [
          "Chất dễ cháy nổ do ma sát",
          "Chất gây đông lạnh nhanh",
          "Chất hoàn toàn vô hại",
          "Chất ăn mòn mạnh (như H₂SO₄, HCl đặc, NaOH) gây bỏng da và hỏng mắt"
        ],
        "en": [
          "Friction-sensitive explosive",
          "Cryogenic freezing agent",
          "Completely harmless",
          "Corrosive substance (e.g., H₂SO₄, conc. HCl, NaOH) causing severe burns"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Khi đun nóng chất lỏng trong ống nghiệm bằng kẹp gỗ, cần kẹp ở vị trí nào và hướng miệng ống ra đâu?",
        "en": "When heating liquid in a test tube with a wooden clamp, where do you clamp and point the mouth?"
      },
      "options": {
        "vi": [
          "Kẹp ở khoảng 1/3 tính từ miệng ống, hơ đều thân ống trước và hướng miệng ống về phía không có người",
          "Kẹp ở mép miệng ống rồi giữ yên sát đáy ngay lập tức",
          "Đổ đầy 100% ống nghiệm rồi nút chặt",
          "Kẹp ngay sát đáy ống và hướng miệng ống về phía mặt mình"
        ],
        "en": [
          "Clamp ~1/3 from the mouth, preheat evenly, and point the mouth away from everyone",
          "Clamp the rim and heat one spot immediately",
          "Fill 100% full and stopper tightly",
          "Clamp at the bottom and point toward your face"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Tại sao khi xúc hóa chất rắn dạng bột bằng thìa thủy tinh cần đậy nắp lọ lại ngay sau khi lấy?",
        "en": "Why must you recap reagent bottles immediately after scooping solid chemicals?"
      },
      "options": {
        "vi": [
          "Để dễ nhớ tên thí nghiệm",
          "Tránh hóa chất hút ẩm, oxi hóa ngoài không khí, rơi vãi hoặc lẫn nhầm nắp giữa các lọ",
          "Để hóa chất tự nóng lên nhanh hơn",
          "Vì không khí làm biến đổi công thức của thủy tinh"
        ],
        "en": [
          "Helps memorize lab names",
          "Prevents moisture absorption, air oxidation, spills, and swapping caps between bottles",
          "Warms the solid faster",
          "Air alters borosilicate glass"
        ]
      },
      "ans": 1
    }
  ],
  "k9_b18_na_cl2": [
    {
      "q": {
        "vi": "Trước khi đốt mẩu natri (Na) trên muỗng sắt rồi đưa vào bình khí Cl₂, cần xử lí mẩu Na bằng giấy lọc để làm gì?",
        "en": "Why blot a piece of sodium (Na) on filter paper before heating and lowering it into Cl₂?"
      },
      "options": {
        "vi": [
          "Làm ướt mẩu Na bằng nước cất cho dễ cháy",
          "Làm giảm nhiệt độ nóng chảy của Na xuống 0 °C",
          "Phủ thêm lớp muối ăn lên bề mặt Na",
          "Thấm khô lớp dầu hỏa/paraffin bảo quản bám ngoài mẩu Na để tránh khói đen và cháy dầu gây nhiễu"
        ],
        "en": [
          "Wet Na with water to aid burning",
          "Lower Na melting point to 0 °C",
          "Coat Na with table salt",
          "Blot off protective mineral oil to prevent oil smoke and combustion interference"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Hiện tượng đặc trưng khi đưa mẩu Na nóng chảy vào bình tam giác chứa khí Cl₂ màu vàng lục là:",
        "en": "What happens when molten Na is lowered into a flask of yellow-green Cl₂ gas?"
      },
      "options": {
        "vi": [
          "Na cháy sáng rực với ngọn lửa màu vàng tươi, tạo khói trắng dày đặc (tinh thể NaCl) và màu vàng lục nhạt dần",
          "Tạo khí màu nâu đỏ bay ra ngoài",
          "Xuất hiện dung dịch màu xanh lam dưới đáy bình",
          "Na tắt ngay không cháy trong khí Cl₂"
        ],
        "en": [
          "Na burns intensely with a bright yellow flame, forming dense white NaCl smoke as yellow-green Cl₂ fades",
          "Brown fumes evolve",
          "A blue liquid pools at the bottom",
          "Na extinguishes immediately"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Lớp cát khô ở đáy bình Cl₂ và nút bông tẩm NaOH ở miệng bình có tác dụng lần lượt là:",
        "en": "What are the respective roles of dry sand at the Cl₂ flask bottom and NaOH-soaked cotton at the mouth?"
      },
      "options": {
        "vi": [
          "Cả hai chỉ dùng để trang trí cho dễ nhìn",
          "Cát khô bảo vệ đáy bình khỏi nhiệt (không dùng nước vì Na + H₂O nổ); bông NaOH hấp thụ khí Cl₂ độc thoát ra",
          "Cát khô xúc tác cho Cl₂; bông NaOH làm tăng áp suất",
          "Cát khô hút khí Cl₂; bông NaOH tạo thêm khí H₂"
        ],
        "en": [
          "Both are purely decorative",
          "Dry sand cushions heat safely (water would explode with Na); NaOH cotton absorbs toxic escaping Cl₂",
          "Sand catalyzes Cl₂; NaOH raises pressure",
          "Sand absorbs Cl₂; NaOH generates H₂"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng giữa Na và khí Cl₂ là:",
        "en": "What is the balanced equation between Na and Cl₂ gas?"
      },
      "options": {
        "vi": [
          "2Na + 2Cl₂ → 2NaCl₂",
          "Na + Cl₂ → NaCl₂",
          "2Na + Cl₂ —(t°)→ 2NaCl",
          "Na + 2Cl₂ → NaCl₄"
        ],
        "en": [
          "2Na + 2Cl₂ → 2NaCl₂",
          "Na + Cl₂ → NaCl₂",
          "2Na + Cl₂ —(heat)→ 2NaCl",
          "Na + 2Cl₂ → NaCl₄"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Hòa tan chất rắn trắng tạo thành sau phản ứng vào nước rồi nhỏ AgNO₃ vào sẽ thấy kết tủa trắng AgCl, chứng tỏ sản phẩm chứa ion:",
        "en": "Dissolving the white solid product in water and adding AgNO₃ gives white AgCl↓, proving the product contains:"
      },
      "options": {
        "vi": [
          "Ion sulfate (SO₄²⁻)",
          "Ion hydroxide (OH⁻)",
          "Ion carbonate (CO₃²⁻)",
          "Ion chloride (Cl⁻) trong muối NaCl"
        ],
        "en": [
          "Sulfate ion (SO₄²⁻)",
          "Hydroxide ion (OH⁻)",
          "Carbonate ion (CO₃²⁻)",
          "Chloride ion (Cl⁻) from NaCl"
        ]
      },
      "ans": 3
    }
  ],
  "k9_b18_fe_cl2": [
    {
      "q": {
        "vi": "Khi đưa dây sắt đã đốt nóng đỏ vào bình khí Cl₂ vàng lục, hiện tượng quan sát được là:",
        "en": "Lowering red-hot iron wire into yellow-green Cl₂ gas produces:"
      },
      "options": {
        "vi": [
          "Sắt cháy tạo khói trắng tinh khiết của FeCl₂",
          "Dây sắt không phản ứng với Cl₂",
          "Tạo dung dịch không màu ngay lập tức",
          "Sắt cháy sáng tạo đám khói màu nâu đỏ đặc trưng của FeCl₃"
        ],
        "en": [
          "Pure white FeCl₂ smoke",
          "Iron does not react with Cl₂",
          "Immediate colorless liquid",
          "Iron burns brightly generating characteristic reddish-brown FeCl₃ smoke"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phương trình hóa học đúng khi đốt sắt trong khí chlorine dư là:",
        "en": "What is the balanced equation for burning iron in excess Cl₂?"
      },
      "options": {
        "vi": [
          "2Fe + 3Cl₂ —(t°)→ 2FeCl₃",
          "3Fe + 2Cl₂ —(t°)→ Fe₃Cl₄",
          "Fe + 3Cl₂ —(t°)→ FeCl₆",
          "Fe + Cl₂ —(t°)→ FeCl₂"
        ],
        "en": [
          "2Fe + 3Cl₂ —(heat)→ 2FeCl₃",
          "3Fe + 2Cl₂ —(heat)→ Fe₃Cl₄",
          "Fe + 3Cl₂ —(heat)→ FeCl₆",
          "Fe + Cl₂ —(heat)→ FeCl₂"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vì sao sắt tác dụng với Cl₂ tạo muối sắt(III) (FeCl₃) còn sắt tác dụng với HCl loãng chỉ tạo muối sắt(II) (FeCl₂)?",
        "en": "Why does Fe + Cl₂ yield iron(III) chloride (FeCl₃) whereas Fe + dilute HCl yields iron(II) chloride (FeCl₂)?"
      },
      "options": {
        "vi": [
          "Vì HCl không chứa nguyên tố chlorine",
          "Vì Cl₂ chỉ phản ứng với Fe ở trạng thái dung dịch",
          "Vì Cl₂ là chất oxi hóa rất mạnh, oxi hóa Fe lên số oxi hóa cao nhất +3; còn H⁺ trong HCl chỉ oxi hóa Fe lên +2",
          "Vì FeCl₂ không tồn tại ở nhiệt độ thường"
        ],
        "en": [
          "HCl contains no chlorine",
          "Cl₂ only reacts in aqueous solution",
          "Cl₂ is a strong oxidizer pushing Fe to +3, whereas H⁺ in HCl only oxidizes Fe to +2",
          "FeCl₂ does not exist"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Khi rót nước cất vào bình sau phản ứng Fe + Cl₂ rồi lắc nhẹ, dung dịch thu được có màu gì?",
        "en": "Adding distilled water to the flask after Fe + Cl₂ and swirling gives what solution color?"
      },
      "options": {
        "vi": [
          "Màu vàng nâu đặc trưng của dung dịch muối FeCl₃",
          "Màu xanh lục nhạt của FeCl₂",
          "Màu xanh lam đậm",
          "Hoàn toàn không màu"
        ],
        "en": [
          "Characteristic yellow-brown color of aqueous FeCl₃",
          "Pale green of FeCl₂",
          "Deep royal blue",
          "Completely colorless"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phản ứng dùng nút bông tẩm NaOH ở miệng bình Cl₂ để xử lí khí dư là:",
        "en": "Which reaction occurs on the NaOH-soaked cotton plug to neutralize excess Cl₂?"
      },
      "options": {
        "vi": [
          "Cl₂ + NaOH → NaCl + H₂O",
          "Cl₂ + NaOH → NaH + ClO",
          "Cl₂ + 2NaOH → 2NaCl + O₂↑",
          "Cl₂ + 2NaOH → NaCl + NaClO + H₂O"
        ],
        "en": [
          "Cl₂ + NaOH → NaCl + H₂O",
          "Cl₂ + NaOH → NaH + ClO",
          "Cl₂ + 2NaOH → 2NaCl + O₂↑",
          "Cl₂ + 2NaOH → NaCl + NaClO + H₂O"
        ]
      },
      "ans": 3
    }
  ],
  "k9_b19_metal_water": [
    {
      "q": {
        "vi": "Thả lần lượt mẩu Na, đinh sắt (Fe) và dây đồng (Cu) vào ba chậu/cốc nước cất có nhỏ phenolphthalein ở nhiệt độ thường, hiện tượng đúng là:",
        "en": "Dropping Na, an Fe nail, and Cu wire into room-temperature water with phenolphthalein shows:"
      },
      "options": {
        "vi": [
          "Chỉ có Na phản ứng mãnh liệt, chạy tròn trên mặt nước, sủi bọt khí H₂ và làm nước hóa hồng; Fe và Cu không phản ứng",
          "Chỉ có Cu tan nhanh trong nước lạnh",
          "Fe phản ứng mạnh hơn Na làm nước hóa xanh",
          "Cả ba kim loại đều sủi bọt khí H₂ mạnh như nhau"
        ],
        "en": [
          "Only Na reacts vigorously, skimming across the surface with H₂ fizz and turning water pink; Fe and Cu do not react",
          "Only Cu dissolves in cold water",
          "Fe reacts faster than Na",
          "All three fizz equally"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Tại sao mẩu natri (Na) nổi và nóng chảy thành giọt cầu chạy nhanh trên mặt nước?",
        "en": "Why does sodium float, melt into a silvery sphere, and dart across the water surface?"
      },
      "options": {
        "vi": [
          "Vì Na nặng hơn nước nhưng có nam châm đẩy lên",
          "Vì nước lạnh đóng băng đẩy Na lên trên",
          "Vì Na tạo lớp dầu bao quanh",
          "Vì Na nhẹ hơn nước (D ≈ 0,97 g/cm³), nhiệt độ nóng chảy thấp (97,8 °C), phản ứng tỏa nhiều nhiệt và luồng khí H₂ đẩy nó chuyển động"
        ],
        "en": [
          "Magnetic repulsion lifts Na",
          "Cold water freezes beneath Na",
          "Na secretes oil",
          "Na is less dense than water (0.97 g/cm³), melts at 97.8 °C from exothermic heat, and is propelled by escaping H₂"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phương trình hóa học của phản ứng giữa natri và nước là:",
        "en": "What is the balanced equation for sodium reacting with water?"
      },
      "options": {
        "vi": [
          "2Na + 2H₂O → 2NaOH + H₂↑",
          "2Na + H₂O → Na₂O + H₂↑",
          "Na + H₂O → NaO + H₂↑",
          "Na + 2H₂O → Na(OH)₂ + H₂↑"
        ],
        "en": [
          "2Na + 2H₂O → 2NaOH + H₂↑",
          "2Na + H₂O → Na₂O + H₂↑",
          "Na + H₂O → NaO + H₂↑",
          "Na + 2H₂O → Na(OH)₂ + H₂↑"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Dung dịch chuyển sang màu hồng cánh sen sau khi thả Na vào nước có phenolphthalein chứng tỏ:",
        "en": "The magenta-pink color after Na reacts in water with phenolphthalein proves:"
      },
      "options": {
        "vi": [
          "Nước đã đạt 100 °C",
          "Sản phẩm tạo thành là dung dịch base mạnh (NaOH)",
          "Dung dịch tạo thành có tính acid mạnh",
          "Khí H₂ có màu hồng"
        ],
        "en": [
          "Water reached 100 °C",
          "A strong alkali (NaOH) formed in solution",
          "A strong acid formed",
          "H₂ gas is pink"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Quy tắc an toàn bắt buộc khi lấy mẩu Na cho vào nước là:",
        "en": "What is the mandatory safety rule when placing sodium into water?"
      },
      "options": {
        "vi": [
          "Dùng kẹp gắp (panh) lấy mẩu Na nhỏ cỡ hạt đậu xanh và thấm khô dầu trước, tuyệt đối không cầm tay trực tiếp",
          "Dùng nước sôi 100 °C thay cho nước thường",
          "Đậy kín nắp cốc lại ngay sau khi thả Na",
          "Cầm tay trực tiếp thả cả thỏi Na lớn vào cốc nhỏ"
        ],
        "en": [
          "Use metal forceps with a pea-sized blotted piece; never touch Na with bare hands",
          "Use boiling water",
          "Seal the beaker tightly",
          "Drop a large chunk by hand"
        ]
      },
      "ans": 0
    }
  ],
  "k9_b19_fe_cu_acid": [
    {
      "q": {
        "vi": "Cho đinh sắt (Fe) và mẩu dây đồng (Cu) vào hai ống nghiệm chứa dung dịch HCl loãng, hiện tượng quan sát được là:",
        "en": "Placing an iron nail (Fe) and copper wire (Cu) into separate tubes of dilute HCl shows:"
      },
      "options": {
        "vi": [
          "Cả hai ống đều tạo kết tủa trắng",
          "Ống chứa Fe sủi bọt khí không màu H₂ và dung dịch chuyển xanh lục nhạt; ống chứa Cu không có hiện tượng",
          "Cả hai ống đều sủi bọt khí H₂ mạnh",
          "Ống chứa Cu tan tạo dung dịch xanh lam; ống chứa Fe không phản ứng"
        ],
        "en": [
          "Both form white precipitates",
          "Fe tube bubbles colorless H₂ and turns pale green; Cu tube shows no reaction",
          "Both tubes fizz vigorously",
          "Cu dissolves into blue solution; Fe does not react"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Thí nghiệm so sánh Fe và Cu với dung dịch HCl khẳng định thứ tự mức độ hoạt động hóa học nào?",
        "en": "Comparing Fe and Cu in dilute HCl establishes which reactivity order?"
      },
      "options": {
        "vi": [
          "Fe hoạt động hóa học mạnh hơn H, còn Cu yếu hơn H (Fe > H > Cu)",
          "H > Fe > Cu",
          "Cu > Fe > H",
          "Fe và Cu hoạt động bằng nhau"
        ],
        "en": [
          "Fe is more reactive than H, while Cu is less reactive than H (Fe > H > Cu)",
          "H > Fe > Cu",
          "Cu > Fe > H",
          "Fe and Cu have equal reactivity"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Muối tạo thành trong ống nghiệm chứa đinh sắt và dung dịch HCl là:",
        "en": "Which salt forms in the iron nail + dilute HCl test tube?"
      },
      "options": {
        "vi": [
          "FeCl₃ (iron(III) chloride)",
          "CuCl₂",
          "Fe(OH)₂",
          "FeCl₂ (iron(II) chloride)"
        ],
        "en": [
          "FeCl₃ (iron(III) chloride)",
          "CuCl₂",
          "Fe(OH)₂",
          "FeCl₂ (iron(II) chloride)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vì sao khi thả đinh sắt vào ống nghiệm thủy tinh nên nghiêng ống rồi cho đinh trượt nhẹ theo thành ống?",
        "en": "Why tilt a glass test tube and let an iron nail slide gently down the wall?"
      },
      "options": {
        "vi": [
          "Tránh đinh sắt nặng rơi thẳng đứng làm nứt hoặc thủng đáy ống nghiệm thủy tinh",
          "Để đinh sắt tự quay tròn",
          "Để ngăn bọt khí H₂ nổi lên",
          "Để tăng tốc độ phản ứng lên gấp đôi"
        ],
        "en": [
          "Prevents the heavy nail from cracking or shattering the glass tube bottom",
          "Makes the nail spin",
          "Stops H₂ bubbles rising",
          "Doubles reaction rate"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Cặp kim loại nào sau đây đều KHÔNG tác dụng với dung dịch HCl loãng ở điều kiện thường?",
        "en": "Which pair of metals BOTH fail to react with dilute HCl at room temperature?"
      },
      "options": {
        "vi": [
          "Mg và Zn",
          "Cu và Ag (hoặc Au)",
          "Na và Fe",
          "Fe và Al"
        ],
        "en": [
          "Mg and Zn",
          "Cu and Ag (or Au)",
          "Na and Fe",
          "Fe and Al"
        ]
      },
      "ans": 1
    }
  ],
  "k9_b19_cu_agno3": [
    {
      "q": {
        "vi": "Khi nhúng dây đồng (Cu) đã làm sạch vào ống nghiệm đựng dung dịch AgNO₃ không màu, hiện tượng xảy ra là:",
        "en": "Dipping clean copper wire (Cu) into colorless AgNO₃ solution produces:"
      },
      "options": {
        "vi": [
          "Dung dịch chuyển màu vàng nâu không có kim loại bám",
          "Dây đồng chuyển sang màu đen và sủi bọt khí H₂ mạnh",
          "Có lớp tinh thể bạc (Ag) trắng sáng bám xù lên dây đồng và dung dịch dần chuyển sang màu xanh lam",
          "Không có hiện tượng gì xảy ra"
        ],
        "en": [
          "Solution turns yellow-brown with no deposit",
          "Copper turns black with vigorous H₂ fizz",
          "Silvery-white dendritic silver (Ag) coats the copper wire while the solution gradually turns blue",
          "No observable change"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng giữa Cu và dung dịch AgNO₃ là:",
        "en": "What is the balanced equation for Cu reacting with aqueous AgNO₃?"
      },
      "options": {
        "vi": [
          "Cu + 2AgNO₃ → CuO + 2Ag + 2NO₂",
          "Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓",
          "Cu + AgNO₃ → CuNO₃ + Ag↓",
          "2Cu + AgNO₃ → Cu₂NO₃ + Ag↓"
        ],
        "en": [
          "Cu + 2AgNO₃ → CuO + 2Ag + 2NO₂",
          "Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓",
          "Cu + AgNO₃ → CuNO₃ + Ag↓",
          "2Cu + AgNO₃ → Cu₂NO₃ + Ag↓"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Nguyên nhân dung dịch từ không màu chuyển dần sang màu xanh lam là do sự tạo thành ion nào?",
        "en": "Which ion causes the solution to turn from colorless to blue?"
      },
      "options": {
        "vi": [
          "Ion Cu²⁺ trong muối Cu(NO₃)₂ tan vào dung dịch",
          "Ion NO₃⁻ có màu xanh lam",
          "Ion Fe²⁺ lẫn trong dây đồng",
          "Ion Ag⁺ đổi màu ngoài ánh sáng"
        ],
        "en": [
          "Aqueous Cu²⁺ ions from Cu(NO₃)₂",
          "Blue NO₃⁻ ions",
          "Impurity Fe²⁺ ions",
          "Light-sensitive Ag⁺ ions"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Sau một thời gian phản ứng Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag, khối lượng thanh đồng (kể cả phần bạc bám vào) sẽ thay đổi ra sao?",
        "en": "As Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag proceeds, how does the mass of the wire (including deposited Ag) change?"
      },
      "options": {
        "vi": [
          "Giảm đi vì đồng bị hòa tan bớt",
          "Giảm về không",
          "Hoàn toàn không đổi",
          "Tăng lên vì cứ 1 mol Cu (64 g) tan ra thì có 2 mol Ag (216 g) bám lên thanh"
        ],
        "en": [
          "Decreases as Cu dissolves",
          "Drops to zero",
          "Remains strictly constant",
          "Increases because 1 mol Cu (64 g) dissolves while 2 mol Ag (216 g) deposits"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Thí nghiệm Cu đẩy Ag ra khỏi muối AgNO₃ chứng minh điều gì về dãy hoạt động hóa học?",
        "en": "Copper displacing silver from AgNO₃ proves what about the reactivity series?"
      },
      "options": {
        "vi": [
          "Đồng đẩy được mọi kim loại kể cả Na",
          "Bạc (Ag) hoạt động hóa học mạnh hơn đồng (Cu)",
          "Đồng (Cu) hoạt động hóa học mạnh hơn bạc (Ag)",
          "AgNO₃ là acid mạnh"
        ],
        "en": [
          "Copper displaces all metals including Na",
          "Silver is more reactive than copper",
          "Copper (Cu) is more chemically reactive than silver (Ag)",
          "AgNO₃ is a strong acid"
        ]
      },
      "ans": 2
    }
  ],
  "k9_b23_butane_burn": [
    {
      "q": {
        "vi": "Khi đốt bật lửa gas (butane, C₄H₁₀) dưới bình tam giác khô úp ngược, hiện tượng xuất hiện ngay trên thành trong bình là:",
        "en": "Burning a butane gas lighter beneath an inverted dry conical flask first produces:"
      },
      "options": {
        "vi": [
          "Không có hiện tượng gì cho đến khi đổ acid",
          "Lớp hơi nước mờ đọng thành giọt nhỏ trên thành thủy tinh, chứng tỏ sản phẩm cháy có H₂O",
          "Lớp kết tủa trắng phủ kín thành bình",
          "Ngọn lửa đổi sang màu tím đậm"
        ],
        "en": [
          "Nothing until acid is added",
          "A mist of condensed water droplets on the inner glass wall, proving H₂O is a combustion product",
          "White solid crust on the glass",
          "Flame turns deep violet"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Sau khi xoay xuôi bình tam giác, rót nước vôi trong Ca(OH)₂ vào và lắc nhẹ thấy nước vôi trong bị vẩn đục. Điều này chứng minh:",
        "en": "After flipping the flask upright, pouring in limewater Ca(OH)₂ and swirling turns it milky, proving:"
      },
      "options": {
        "vi": [
          "Hơi nước làm đục nước vôi trong",
          "Trong bật lửa có chứa sẵn CaCO₃",
          "Sản phẩm cháy của butane có khí CO₂ (tạo CaCO₃↓ trắng)",
          "Khí butane chưa cháy làm đục Ca(OH)₂"
        ],
        "en": [
          "Water vapor turns limewater milky",
          "The lighter contains CaCO₃",
          "Butane combustion produces CO₂ gas (forming white CaCO₃↓)",
          "Unburned butane clouds Ca(OH)₂"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng đốt cháy hoàn toàn butane (C₄H₁₀) là:",
        "en": "What is the balanced equation for complete combustion of butane (C₄H₁₀)?"
      },
      "options": {
        "vi": [
          "C₄H₁₀ + 6O₂ —(t°)→ 4CO₂ + 5H₂O",
          "2C₄H₁₀ + 9O₂ —(t°)→ 8CO + 10H₂O",
          "C₄H₁₀ + 4O₂ —(t°)→ 4CO₂ + 5H₂",
          "2C₄H₁₀ + 13O₂ —(t°)→ 8CO₂ + 10H₂O"
        ],
        "en": [
          "C₄H₁₀ + 6O₂ —(heat)→ 4CO₂ + 5H₂O",
          "2C₄H₁₀ + 9O₂ —(heat)→ 8CO + 10H₂O",
          "C₄H₁₀ + 4O₂ —(heat)→ 4CO₂ + 5H₂",
          "2C₄H₁₀ + 13O₂ —(heat)→ 8CO₂ + 10H₂O"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vì sao bình tam giác dùng để úp trên ngọn lửa butane lúc đầu phải thật KHÔ?",
        "en": "Why must the inverted conical flask be completely DRY at the start?"
      },
      "options": {
        "vi": [
          "Để khẳng định chắc chắn lớp sương nước đọng trên thành bình sinh ra từ phản ứng cháy chứ không phải nước có sẵn",
          "Để ngọn lửa butane chuyển sang màu xanh",
          "Vì bình ướt không giữ được khí CO₂",
          "Để bình không bị trượt khỏi tay"
        ],
        "en": [
          "To confirm the condensed droplets come from combustion rather than pre-existing moisture",
          "To turn the flame blue",
          "Wet glass cannot hold CO₂",
          "To prevent slipping"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Trong bình chứa khí đốt hóa lỏng (gas đun nấu gia đình) ở Việt Nam thường chứa hỗn hợp hai alkane chính nào?",
        "en": "Household LPG cylinders mainly contain a mixture of which two alkanes?"
      },
      "options": {
        "vi": [
          "Ethanol và Acetic acid",
          "Propane (C₃H₈) và Butane (C₄H₁₀)",
          "Ethylene (C₂H₄) và Acetylene (C₂H₂)",
          "Benzene (C₆H₆) và Toluene (C₇H₈)"
        ],
        "en": [
          "Ethanol and Acetic acid",
          "Propane (C₃H₈) and Butane (C₄H₁₀)",
          "Ethylene (C₂H₄) and Acetylene (C₂H₂)",
          "Benzene and Toluene"
        ]
      },
      "ans": 1
    }
  ],
  "k9_b24_ethylene": [
    {
      "q": {
        "vi": "Điều kiện thích hợp nhất để điều chế khí ethylene (C₂H₄) từ ethanol là:",
        "en": "Optimal conditions to prepare ethylene (C₂H₄) from ethanol are:"
      },
      "options": {
        "vi": [
          "NaOH đặc, đun 170 °C",
          "HCl đặc ở nhiệt độ phòng",
          "H₂SO₄ loãng 10%, đun 50 °C",
          "H₂SO₄ đặc (tỉ lệ thể tích C₂H₅OH : H₂SO₄ ≈ 1 : 2), đun ~170 °C kèm đá bọt"
        ],
        "en": [
          "Conc. NaOH at 170 °C",
          "Conc. HCl at room temp",
          "10% dilute H₂SO₄ at 50 °C",
          "Conc. H₂SO₄ (C₂H₅OH:H₂SO₄ ≈ 1:2), heated to ~170 °C with boiling chips"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Bình rửa khí (hoặc bông tẩm) chứa dung dịch NaOH trong thí nghiệm điều chế ethylene có tác dụng:",
        "en": "What is the role of the NaOH wash bottle (or NaOH cotton) in ethylene preparation?"
      },
      "options": {
        "vi": [
          "Làm lạnh hỗn hợp xuống 0 °C",
          "Cung cấp thêm khí O₂ cho phản ứng",
          "Loại bỏ tạp khí acid như SO₂, CO₂ để tránh SO₂ làm mất màu nước Br₂ gây nhiễu kết quả",
          "Hấp thụ hoàn toàn khí ethylene C₂H₄"
        ],
        "en": [
          "Cool the mixture to 0 °C",
          "Supply extra O₂",
          "Scrub acidic impurities (SO₂, CO₂) so SO₂ cannot falsely decolorize Br₂ water",
          "Absorb all ethylene gas"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Nếu đun hỗn hợp ethanol và H₂SO₄ đặc ở khoảng 140 °C thì sản phẩm hữu cơ chính tạo thành là:",
        "en": "Heating ethanol with conc. H₂SO₄ around 140 °C primarily yields:"
      },
      "options": {
        "vi": [
          "Ethylene tinh khiết (C₂H₄)",
          "Diethyl ether (C₂H₅OC₂H₅)",
          "Methane (CH₄)",
          "Acetic acid (CH₃COOH)"
        ],
        "en": [
          "Pure ethylene (C₂H₄)",
          "Diethyl ether (C₂H₅OC₂H₅)",
          "Methane (CH₄)",
          "Acetic acid (CH₃COOH)"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Khi sục khí ethylene sạch vào dung dịch nước bromine màu vàng cam, hiện tượng quan sát được là:",
        "en": "Bubbling purified ethylene into orange-amber bromine water causes:"
      },
      "options": {
        "vi": [
          "Màu vàng cam nhạt dần rồi mất màu hoàn toàn do phản ứng cộng: C₂H₄ + Br₂ → C₂H₄Br₂",
          "Dung dịch chuyển màu tím đậm",
          "Xuất hiện kết tủa trắng dày đặc",
          "Không có hiện tượng gì xảy ra"
        ],
        "en": [
          "The orange-amber color fades to colorless via addition: C₂H₄ + Br₂ → C₂H₄Br₂",
          "Turns deep purple",
          "Dense white precipitate forms",
          "No change"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Thao tác an toàn quan trọng trước khi tắt bếp điện ở cuối thí nghiệm điều chế ethylene là:",
        "en": "What crucial safety action must precede turning off the heater after ethylene preparation?"
      },
      "options": {
        "vi": [
          "Đổ nước đá lên bình cầu 170 °C",
          "Tắt bếp điện trước rồi mới mở ống dẫn",
          "Đậy nút kín ống nghiệm Br₂ lại",
          "Rút đầu ống dẫn khí ra khỏi ống nghiệm nước Br₂ trước khi tắt bếp để tránh hút ngược dung dịch vào bình cầu nóng"
        ],
        "en": [
          "Pour ice water onto the 170 °C flask",
          "Turn off the heater first",
          "Stopper the Br₂ tube tightly",
          "Withdraw the delivery tube from Br₂ water BEFORE turning off the heater to prevent suck-back"
        ]
      },
      "ans": 3
    }
  ],
  "k9_b26_ethanol_burn": [
    {
      "q": {
        "vi": "Khi châm lửa đốt khoảng 1 mL ethylic alcohol (C₂H₅OH) trong bát sứ, đặc điểm ngọn lửa quan sát được là:",
        "en": "Igniting ~1 mL of ethanol (C₂H₅OH) in a porcelain dish produces what flame?"
      },
      "options": {
        "vi": [
          "Ngọn lửa màu xanh lam nhạt (hơi sáng vàng ở đỉnh), cháy êm dịu, không có muội than và tỏa nhiều nhiệt",
          "Tia lửa bắn tung tóe như đốt sắt",
          "Ngọn lửa đỏ rực kèm rất nhiều khói đen mù mịt",
          "Ethanol không bắt cháy ở áp suất thường"
        ],
        "en": [
          "Pale blue flame (slight warm tip), burning smoothly without soot and releasing heat",
          "Bright firework-like sparks",
          "Red flame with heavy black soot",
          "Ethanol is non-flammable"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng đốt cháy hoàn toàn ethanol là:",
        "en": "What is the balanced equation for complete combustion of ethanol?"
      },
      "options": {
        "vi": [
          "C₂H₅OH + 2O₂ —(t°)→ 2CO₂ + 3H₂O",
          "C₂H₅OH + 3O₂ —(t°)→ 2CO₂ + 3H₂O",
          "2C₂H₅OH + 5O₂ —(t°)→ 4CO₂ + 6H₂O",
          "C₂H₅OH + O₂ —(t°)→ 2CO + 3H₂O"
        ],
        "en": [
          "C₂H₅OH + 2O₂ —(heat)→ 2CO₂ + 3H₂O",
          "C₂H₅OH + 3O₂ —(heat)→ 2CO₂ + 3H₂O",
          "2C₂H₅OH + 5O₂ —(heat)→ 4CO₂ + 6H₂O",
          "C₂H₅OH + O₂ —(heat)→ 2CO + 3H₂O"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Vì sao ethanol được pha vào xăng tạo xăng sinh học (như E5, E10)?",
        "en": "Why is ethanol blended into gasoline as bio-fuel (E5, E10)?"
      },
      "options": {
        "vi": [
          "Vì ethanol không cháy nên làm giảm nhiệt độ động cơ",
          "Vì ethanol không tan trong mọi dung môi hữu cơ",
          "Cháy sạch, tỏa nhiệt cao, có thể sản xuất từ nguyên liệu sinh học tái tạo giúp giảm khí thải độc hại",
          "Vì ethanol nặng hơn xăng nên lắng xuống đáy bình"
        ],
        "en": [
          "Does not burn and cools the engine",
          "Insoluble in organic fuels",
          "Burns cleanly with high heat output from renewable biomass, lowering emissions",
          "Sinks to the bottom of fuel tanks"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Lưu ý an toàn tối quan trọng khi đốt cồn trong bát sứ trên bàn thí nghiệm là:",
        "en": "What is the most critical safety rule when burning ethanol in a porcelain dish?"
      },
      "options": {
        "vi": [
          "Đổ đầy tràn miệng bát sứ cho cháy lâu",
          "Dùng ống nghiệm nút kín để đốt cồn",
          "Rót thêm trực tiếp từ chai cồn vào bát đang cháy để giữ lửa",
          "Chỉ lấy lượng nhỏ (khoảng 1 mL), đặt chai cồn ra xa ngọn lửa và tuyệt đối không châm thêm cồn khi lửa đang cháy"
        ],
        "en": [
          "Fill the dish to the brim",
          "Burn ethanol inside a sealed tube",
          "Pour fresh ethanol directly into the burning dish",
          "Use only ~1 mL, keep the stock bottle far away, and never pour ethanol onto an active flame"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Độ cồn 90° ghi trên chai ethylic alcohol có ý nghĩa là:",
        "en": "What does \"90° alcohol\" on an ethanol bottle mean?"
      },
      "options": {
        "vi": [
          "Trong 100 g nước hòa tan 90 g cồn",
          "Trong 100 mL dung dịch cồn có chứa 90 mL ethylic alcohol nguyên chất",
          "Khối lượng riêng của cồn là 90 g/mL",
          "Nhiệt độ sôi của dung dịch là 90 °C"
        ],
        "en": [
          "90 g ethanol per 100 g water",
          "100 mL of solution contains 90 mL of pure ethanol",
          "Its density is 90 g/mL",
          "Its boiling point is 90 °C"
        ]
      },
      "ans": 1
    }
  ],
  "k9_b26_ethanol_na": [
    {
      "q": {
        "vi": "Vì sao thí nghiệm cho natri (Na) tác dụng với ethanol PHẢI dùng ethanol khan (99,5%) thay vì cồn 70° hay 90°?",
        "en": "Why must the Na + ethanol experiment use anhydrous ethanol (99.5%) rather than 70% or 90% alcohol?"
      },
      "options": {
        "vi": [
          "Vì nước lẫn trong cồn loãng phản ứng rất mãnh liệt với Na (2Na + 2H₂O), gây nhiễu và che lấp phản ứng của ethanol",
          "Vì Na không phản ứng với ethanol nếu có nước",
          "Vì ethanol khan có màu xanh dễ quan sát",
          "Vì cồn 90° có nhiệt độ đông đặc là 25 °C"
        ],
        "en": [
          "Water in aqueous alcohol reacts far more violently with Na, confounding the ethanol reaction",
          "Na will not react if water is present",
          "Anhydrous ethanol is blue",
          "90% alcohol freezes at 25 °C"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Hiện tượng quan sát được khi thả mẩu Na nhỏ (đã thấm dầu) vào ống nghiệm chứa ethanol khan là:",
        "en": "Dropping a small blotted Na piece into anhydrous ethanol produces:"
      },
      "options": {
        "vi": [
          "Mẩu Na nổi bùng cháy thành lửa tím trên mặt thoáng",
          "Mẩu Na chìm xuống đáy ống nghiệm, tan dần êm dịu và sủi bọt khí không màu H₂ đều đặn",
          "Không xảy ra phản ứng ở nhiệt độ phòng",
          "Tạo kết tủa màu nâu đỏ đặc quánh"
        ],
        "en": [
          "Na floats and bursts into lilac flames",
          "Na sinks to the bottom, dissolving smoothly with steady colorless H₂ bubbles",
          "No reaction at room temperature",
          "Thick reddish-brown precipitate forms"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Tại sao mẩu Na chìm trong ethanol khan trong khi lại nổi trên mặt nước?",
        "en": "Why does Na sink in anhydrous ethanol whereas it floats on water?"
      },
      "options": {
        "vi": [
          "Vì lực đẩy Archimedes không tồn tại trong chất hữu cơ",
          "Vì Na hút phân tử ethanol làm tăng khối lượng",
          "Vì khối lượng riêng của Na (0,97 g/cm³) lớn hơn ethanol (0,789 g/cm³) nhưng nhỏ hơn nước (1,00 g/cm³)",
          "Vì ethanol đặc hơn nước rất nhiều"
        ],
        "en": [
          "Buoyancy does not act in organic liquids",
          "Na absorbs ethanol to become heavier",
          "Na density (0.97 g/cm³) exceeds ethanol (0.789 g/cm³) but is less than water (1.00 g/cm³)",
          "Ethanol is much denser than water"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Phương trình hóa học đúng của phản ứng giữa ethylic alcohol và natri là:",
        "en": "What is the balanced equation between ethanol and sodium?"
      },
      "options": {
        "vi": [
          "2C₂H₅OH + 2Na → 2C₂H₅NaO₂ + H₂↑",
          "C₂H₅OH + 2Na → C₂H₄ + 2NaOH",
          "C₂H₅OH + Na → C₂H₅Na + OH",
          "2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑"
        ],
        "en": [
          "2C₂H₅OH + 2Na → 2C₂H₅NaO₂ + H₂↑",
          "C₂H₅OH + 2Na → C₂H₄ + 2NaOH",
          "C₂H₅OH + Na → C₂H₅Na + OH",
          "2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nhóm chức nào trong phân tử C₂H₅OH quyết định khả năng phản ứng với Na giải phóng khí H₂?",
        "en": "Which functional group in C₂H₅OH enables H₂ release with sodium?"
      },
      "options": {
        "vi": [
          "Liên kết C–H trong gốc ethyl",
          "Nhóm hydroxyl (–OH) chứa nguyên tử H linh động",
          "Nhóm methyl (–CH₃)",
          "Liên kết đơn C–C"
        ],
        "en": [
          "Alkyl C–H bonds",
          "The hydroxyl group (–OH) containing an active hydrogen atom",
          "The methyl group (–CH₃)",
          "The C–C single bond"
        ]
      },
      "ans": 1
    }
  ],
  "k9_b27_acetic_props": [
    {
      "q": {
        "vi": "Trong 4 ống nghiệm thử tính chất của dung dịch acetic acid (CH₃COOH) lần lượt với quỳ tím, Zn, CuO và CaCO₃, hiện tượng ở ống chứa CaCO₃ là:",
        "en": "Testing CH₃COOH with litmus, Zn, CuO, and CaCO₃, what occurs in the CaCO₃ tube?"
      },
      "options": {
        "vi": [
          "Sủi bọt khí CO₂ không màu mạnh và đá vôi tan dần: 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + H₂O + CO₂↑",
          "Tạo kết tủa trắng dày đặc hơn",
          "Dung dịch chuyển màu xanh lam trong suốt",
          "Không có phản ứng vì CH₃COOH là acid hữu cơ yếu"
        ],
        "en": [
          "Vigorous colorless CO₂ fizzing as CaCO₃ dissolves: 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + H₂O + CO₂↑",
          "Thicker white precipitate",
          "Clear blue solution",
          "No reaction because CH₃COOH is weak"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi nhỏ dung dịch CH₃COOH lên giấy quỳ tím và vào ống nghiệm chứa bột CuO (đun nhẹ), hiện tượng lần lượt là:",
        "en": "Testing CH₃COOH with purple litmus and gently warmed black CuO yields:"
      },
      "options": {
        "vi": [
          "Quỳ tím hóa xanh; bột CuO không tan",
          "Quỳ tím hóa đỏ nhạt; bột CuO đen tan dần tạo dung dịch màu xanh lam của (CH₃COO)₂Cu",
          "Quỳ tím hóa đỏ; CuO tạo kết tủa đỏ gạch",
          "Quỳ tím không đổi màu; CuO tạo khí H₂"
        ],
        "en": [
          "Litmus turns blue; CuO stays undissolved",
          "Litmus turns pale red; black CuO dissolves into blue (CH₃COO)₂Cu solution",
          "Litmus turns red; brick-red precipitate forms",
          "Litmus unchanged; CuO releases H₂"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Vì sao CH₃COOH đẩy được khí CO₂ ra khỏi muối carbonate (CaCO₃, Na₂CO₃)?",
        "en": "Why can CH₃COOH displace CO₂ gas from carbonate salts (CaCO₃, Na₂CO₃)?"
      },
      "options": {
        "vi": [
          "Vì CaCO₃ tự phân hủy ở 25 °C",
          "Vì CH₃COOH có tính oxi hóa cực mạnh",
          "Vì acetic acid (K_a ≈ 1,8×10⁻⁵) có tính acid mạnh hơn carbonic acid H₂CO₃ (K_a1 ≈ 4,5×10⁻⁷)",
          "Vì CH₃COOH là acid mạnh hơn cả H₂SO₄"
        ],
        "en": [
          "CaCO₃ decomposes spontaneously at 25 °C",
          "CH₃COOH is a strong oxidizer",
          "Acetic acid (K_a ≈ 1.8×10⁻⁵) is a stronger acid than carbonic acid H₂CO₃ (K_a1 ≈ 4.5×10⁻⁷)",
          "CH₃COOH is stronger than H₂SO₄"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Giấm ăn dùng trong gia đình thực chất là dung dịch acetic acid có nồng độ khoảng:",
        "en": "Household vinegar is an aqueous acetic acid solution of approximately what concentration?"
      },
      "options": {
        "vi": [
          "98% – 100%",
          "0,01%",
          "40% – 50%",
          "2% – 5%"
        ],
        "en": [
          "98% – 100%",
          "0.01%",
          "40% – 50%",
          "2% – 5%"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Chất nào sau đây KHÔNG tác dụng với dung dịch acetic acid ở điều kiện thường?",
        "en": "Which substance does NOT react with aqueous acetic acid at room temperature?"
      },
      "options": {
        "vi": [
          "Đá vôi CaCO₃",
          "Kim loại đồng (Cu) và muối NaCl",
          "Dung dịch NaOH",
          "Kim loại kẽm (Zn)"
        ],
        "en": [
          "Limestone CaCO₃",
          "Copper metal (Cu) and NaCl",
          "NaOH solution",
          "Zinc metal (Zn)"
        ]
      },
      "ans": 1
    }
  ],
  "k9_b27_esterification": [
    {
      "q": {
        "vi": "Trong thí nghiệm điều chế ethyl acetate từ CH₃COOH và C₂H₅OH, H₂SO₄ đặc đóng vai trò gì?",
        "en": "In synthesizing ethyl acetate from CH₃COOH and C₂H₅OH, what roles does conc. H₂SO₄ play?"
      },
      "options": {
        "vi": [
          "Làm hạ nhiệt độ sôi của hỗn hợp xuống 40 °C",
          "Vừa làm chất xúc tác tăng tốc độ phản ứng, vừa hút nước làm chuyển dịch cân bằng theo chiều thuận tạo nhiều ester hơn",
          "Là chất tham gia chính tạo mùi thơm",
          "Chỉ dùng để trung hòa CH₃COOH"
        ],
        "en": [
          "Lowers boiling point to 40 °C",
          "Acts as both acid catalyst and dehydrating agent shifting equilibrium toward more ester",
          "Main aromatic reactant",
          "Neutralizes CH₃COOH"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Sau khi đun cách thủy hỗn hợp phản ứng rồi rót vào ống nghiệm chứa dung dịch NaCl bão hòa lạnh, hiện tượng quan sát được là:",
        "en": "After water-bath heating and pouring into cold saturated NaCl solution, you observe:"
      },
      "options": {
        "vi": [
          "Dung dịch chuyển sang màu tím sẫm đồng nhất",
          "Xuất hiện kết tủa màu đen lắng xuống đáy",
          "Chất lỏng tách thành 2 lớp rõ rệt: lớp chất lỏng không màu, mùi thơm ngọt dịu (ethyl acetate) nổi lên trên",
          "Hỗn hợp tan hoàn toàn thành 1 lớp duy nhất"
        ],
        "en": [
          "Homogeneous dark purple liquid",
          "Black solid settles at bottom",
          "Two clear layers form: a colorless, sweet fruity-smelling ethyl acetate layer floats on top",
          "Completely miscible single phase"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao dùng dung dịch NaCl bão hòa lạnh thay vì nước cất tinh khiết để tách lớp ethyl acetate?",
        "en": "Why use cold saturated NaCl solution instead of pure water to separate ethyl acetate?"
      },
      "options": {
        "vi": [
          "NaCl phản ứng tạo thêm ethyl acetate",
          "Nước cất sẽ phá hủy hoàn toàn ester ngay lập tức",
          "NaCl làm đổi màu ester thành vàng đậm",
          "Tăng khối lượng riêng lớp nước và giảm độ tan của ester (hiệu ứng tách muối) giúp lớp ester nổi tách biệt rõ nét"
        ],
        "en": [
          "NaCl produces extra ester",
          "Pure water instantly destroys the ester",
          "NaCl dyes the ester yellow",
          "Raises aqueous density and lowers ester solubility (salting-out), yielding a sharp floating ester layer"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Cho vài viên đá bọt vào ống nghiệm trước khi đun ester hóa có tác dụng:",
        "en": "Adding boiling chips before heating the esterification mixture serves to:"
      },
      "options": {
        "vi": [
          "Điều hòa quá trình sôi, ngăn sôi giật cục làm trào hỗn hợp có H₂SO₄ đặc",
          "Hấp thụ mùi thơm của ester",
          "Tăng khối lượng ester thu được gấp đôi",
          "Xúc tác trực tiếp cho phản ứng ester hóa"
        ],
        "en": [
          "Ensure smooth boiling and prevent bumping of the hot conc. H₂SO₄ mixture",
          "Absorb ester aroma",
          "Double the ester yield",
          "Catalyze esterification directly"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học thuận nghịch của phản ứng ester hóa tạo ethyl acetate là:",
        "en": "What is the reversible equation for ethyl acetate esterification?"
      },
      "options": {
        "vi": [
          "2CH₃COOH + C₂H₅OH → (CH₃COO)₂C₂H₅ + H₂O",
          "CH₃COOH + C₂H₅OH ⇌(H₂SO₄ đặc, t°) CH₃COOC₂H₅ + H₂O",
          "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂↑",
          "CH₃COOH + CH₃OH ⇌ CH₃COOCH₃ + H₂O"
        ],
        "en": [
          "2CH₃COOH + C₂H₅OH → (CH₃COO)₂C₂H₅ + H₂O",
          "CH₃COOH + C₂H₅OH ⇌(conc. H₂SO₄, heat) CH₃COOC₂H₅ + H₂O",
          "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂↑",
          "CH₃COOH + CH₃OH ⇌ CH₃COOCH₃ + H₂O"
        ]
      },
      "ans": 1
    }
  ],
  "k9_b29_silver_mirror": [
    {
      "q": {
        "vi": "Thuốc thử Tollens dùng trong phản ứng tráng bạc glucose được pha chế ngay trước khi làm thí nghiệm bằng cách:",
        "en": "How is Tollens reagent freshly prepared for the glucose silver mirror test?"
      },
      "options": {
        "vi": [
          "Trộn trực tiếp AgNO₃ với dung dịch HCl đặc",
          "Pha AgNO₃ với dung dịch CuSO₄",
          "Đun sôi dung dịch AgNO₃ với bột NaCl",
          "Nhỏ từ từ dung dịch NH₃ vào dung dịch AgNO₃ đến khi kết tủa nâu xám Ag₂O vừa tan hết tạo dung dịch [Ag(NH₃)₂]OH trong suốt"
        ],
        "en": [
          "Mix AgNO₃ with conc. HCl",
          "Mix AgNO₃ with CuSO₄",
          "Boil AgNO₃ with NaCl",
          "Add aqueous NH₃ dropwise to AgNO₃ until brown Ag₂O just redissolves into clear [Ag(NH₃)₂]OH"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Tại sao khi thực hiện phản ứng tráng bạc nên đun cách thủy nhẹ (~65–75 °C) và KHÔNG lắc mạnh ống nghiệm?",
        "en": "Why heat the silver mirror tube gently in a water bath (~65–75 °C) WITHOUT shaking?"
      },
      "options": {
        "vi": [
          "Để tinh thể Ag tạo thành từ từ bám đều thành lớp gương sáng bóng trên thành thủy tinh, tránh tạo cặn bột đen lơ lửng",
          "Vì lắc ống nghiệm sẽ làm khí O₂ thoát ra",
          "Vì bạc chỉ hình thành khi không có nhiệt",
          "Vì glucose bị phân hủy thành than ở 70 °C"
        ],
        "en": [
          "Allows Ag to deposit slowly as a uniform shiny mirror instead of dark loose suspended powder",
          "Shaking releases O₂",
          "Silver forms only without heat",
          "Glucose chars at 70 °C"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Trong phản ứng tráng bạc, 1 mol glucose (C₆H₁₂O₆) khử ion Ag⁺ trong thuốc thử Tollens tạo ra tối đa bao nhiêu mol Ag?",
        "en": "In Tollens reaction, 1 mol glucose (C₆H₁₂O₆) yields at most how many moles of Ag?"
      },
      "options": {
        "vi": [
          "1 mol Ag",
          "6 mol Ag",
          "2 mol Ag",
          "4 mol Ag"
        ],
        "en": [
          "1 mol Ag",
          "6 mol Ag",
          "2 mol Ag",
          "4 mol Ag"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Nhóm chức nào trong phân tử glucose chịu trách nhiệm cho phản ứng tráng bạc?",
        "en": "Which functional group in glucose gives a positive silver mirror test?"
      },
      "options": {
        "vi": [
          "Nhóm aldehyde (–CHO)",
          "Nhóm carboxyl (–COOH)",
          "Nhóm amino (–NH₂)",
          "Liên kết đôi C=C"
        ],
        "en": [
          "Aldehyde group (–CHO)",
          "Carboxyl group (–COOH)",
          "Amino group (–NH₂)",
          "C=C double bond"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Lưu ý an toàn quan trọng sau khi kết thúc thí nghiệm thuốc thử Tollens là:",
        "en": "What safety rule applies immediately after using Tollens reagent?"
      },
      "options": {
        "vi": [
          "Đun cạn dung dịch Tollens đến khô kiệt",
          "Đổ thêm NaOH đặc vào rồi lắc mạnh",
          "Đóng kín lọ Tollens để dành dùng cả năm",
          "Không lưu trữ dung dịch Tollens dư lâu ngày vì dễ tạo kết tủa Ag₃N nổ; cần pha loãng/acid hóa nhẹ rồi thải bỏ đúng quy định"
        ],
        "en": [
          "Evaporate completely to dryness",
          "Add conc. NaOH and shake",
          "Store sealed for months",
          "Never store leftover Tollens reagent (forms explosive silver nitride Ag₃N); neutralize/dispose promptly"
        ]
      },
      "ans": 3
    }
  ],
  "k9_b30_starch_iodine": [
    {
      "q": {
        "vi": "Khi nhỏ vài giọt dung dịch iodine (I₂/KI) màu vàng nâu vào ống nghiệm chứa hồ tinh bột ở nhiệt độ thường, hiện tượng là:",
        "en": "Adding yellow-brown iodine (I₂/KI) solution to starch paste at room temperature produces:"
      },
      "options": {
        "vi": [
          "Dung dịch chuyển sang màu xanh tím đậm đặc trưng",
          "Dung dịch mất màu hoàn toàn thành trong suốt",
          "Sủi bọt khí màu tím bay lên",
          "Xuất hiện kết tủa đỏ gạch lắng xuống đáy"
        ],
        "en": [
          "Characteristic deep blue-violet color",
          "Turns completely colorless",
          "Purple gas fizzes out",
          "Brick-red precipitate"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi đun nóng nhẹ ống nghiệm hồ tinh bột – iodine đang có màu xanh tím rồi sau đó để nguội (hoặc ngâm nước đá), hiện tượng thuận nghịch xảy ra là:",
        "en": "Gently heating the blue-violet starch–iodine tube and then cooling it in an ice bath shows:"
      },
      "options": {
        "vi": [
          "Đun nóng: màu chuyển sang đỏ tươi vĩnh viễn",
          "Làm lạnh làm dung dịch chuyển sang màu xanh lá",
          "Màu xanh tím không bao giờ thay đổi theo nhiệt độ",
          "Đun nóng: màu xanh tím phai nhạt dần đến mất màu; Làm lạnh: màu xanh tím xuất hiện trở lại!"
        ],
        "en": [
          "Heating turns it permanently bright red",
          "Cooling turns it green",
          "Color is independent of temperature",
          "Heating: blue-violet fades to colorless; Cooling: deep blue-violet returns reversibly!"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Giải thích nguyên nhân hiện tượng đổi màu thuận nghịch theo nhiệt độ của phức hồ tinh bột – iodine:",
        "en": "What explains the reversible thermochromism of the starch–iodine complex?"
      },
      "options": {
        "vi": [
          "Cấu trúc xoắn lò xo của amylose giữ phân tử I₂ tạo màu xanh tím; khi đun nóng mạch duỗi ra giải phóng I₂ (nhạt màu), khi nguội xoắn lại bắt giữ I₂",
          "Iodine phản ứng cộng phá hủy vĩnh viễn tinh bột khi đun",
          "Tinh bột biến thành glucose ở 60 °C rồi tái hợp thành tinh bột khi lạnh",
          "Nước đá sinh thêm phân tử I₂ mới"
        ],
        "en": [
          "Helical amylose cages I₂ producing blue-violet; heat uncoils the helix releasing I₂ (fading), and cooling re-forms the helix",
          "Iodine permanently destroys starch",
          "Starch turns to glucose at 60 °C and back when cold",
          "Ice generates fresh I₂"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phản ứng hồ tinh bột + I₂ được ứng dụng thực tế để nhận biết những chất nào?",
        "en": "What substances can the starch–iodine test identify in practice?"
      },
      "options": {
        "vi": [
          "Nhận biết khí CO₂ và khí H₂",
          "Nhận biết riêng cellulose trong bông gòn",
          "Dùng I₂ để nhận biết tinh bột (trong gạo, khoai, chuối xanh) hoặc dùng hồ tinh bột để nhận biết sự có mặt của I₂",
          "Phân biệt NaCl và KCl"
        ],
        "en": [
          "Detect CO₂ and H₂",
          "Detect cellulose in cotton",
          "Use I₂ to detect starch (rice, potato, unripe banana) or starch paste to detect I₂",
          "Distinguish NaCl from KCl"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Nhỏ dung dịch iodine lên lát cắt củ khoai tây sống và lát cắt quả chuối chín kỹ, nhận xét nào đúng?",
        "en": "Dropping iodine onto raw potato vs fully ripe banana shows:"
      },
      "options": {
        "vi": [
          "Khoai tây sống chuyển xanh tím rất đậm (giàu tinh bột); chuối chín kỹ lên màu rất nhạt vì tinh bột đã chuyển hóa phần lớn thành đường",
          "Cả hai đều không đổi màu",
          "Khoai tây chuyển màu đỏ gạch",
          "Chuối chín kỹ lên màu xanh tím đậm hơn khoai tây"
        ],
        "en": [
          "Raw potato turns intense blue-violet (starch-rich); ripe banana stains faintly as starch converted to sugars",
          "Neither changes color",
          "Potato turns brick-red",
          "Ripe banana stains darker than potato"
        ]
      },
      "ans": 0
    }
  ],
  "k9_b30_starch_hydrolysis": [
    {
      "q": {
        "vi": "Trong thí nghiệm thủy phân tinh bột bằng acid HCl (hoặc H₂SO₄ loãng), trước khi thử sản phẩm bằng Cu(OH)₂/OH⁻ hoặc Tollens, bước BẮT BUỘC phải thực hiện là:",
        "en": "After acid hydrolysis of starch, what step is MANDATORY before testing with Cu(OH)₂/OH⁻ or Tollens?"
      },
      "options": {
        "vi": [
          "Để nguội rồi trung hòa hết acid dư bằng NaHCO₃ (hoặc NaOH) đến môi trường kiềm nhẹ",
          "Đun cạn đến khi cháy đen",
          "Lọc bỏ toàn bộ dung dịch giữ lại nước cất",
          "Thêm tiếp H₂SO₄ đặc vào cho phản ứng nhanh hơn"
        ],
        "en": [
          "Cool and neutralize excess acid with NaHCO₃ (or NaOH) to a mildly alkaline pH",
          "Boil to charred dryness",
          "Discard the liquid filtrate",
          "Add extra conc. H₂SO₄"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Điều gì xảy ra nếu QUÊN trung hòa acid dư mà cho ngay Cu(OH)₂ hoặc thuốc thử Tollens vào dung dịch thủy phân?",
        "en": "What happens if you FORGET to neutralize excess acid before adding Cu(OH)₂ or Tollens?"
      },
      "options": {
        "vi": [
          "Kết tủa đỏ gạch Cu₂O xuất hiện nhanh gấp đôi",
          "Tạo lớp gương bạc sáng hơn bình thường",
          "Dung dịch biến thành hồ tinh bột ban đầu",
          "Acid dư phá hủy ngay Cu(OH)₂ (thành Cu²⁺ xanh loãng) hoặc phá hủy phức [Ag(NH₃)₂]⁺ nên KHÔNG thấy kết tủa Cu₂O đỏ gạch hay gương bạc!"
        ],
        "en": [
          "Brick-red Cu₂O forms twice as fast",
          "A brighter silver mirror forms",
          "Starch re-polymerizes immediately",
          "Excess acid destroys Cu(OH)₂ or [Ag(NH₃)₂]⁺ so NO brick-red Cu₂O or silver mirror forms!"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Sản phẩm cuối cùng của quá trình thủy phân hoàn toàn tinh bột (C₆H₁₀O₅)_n trong môi trường acid đun nóng là:",
        "en": "What is the final product of complete acid hydrolysis of starch (C₆H₁₀O₅)_n?"
      },
      "options": {
        "vi": [
          "Ethanol (C₂H₅OH)",
          "Saccharose (C₁₂H₂₂O₁₁)",
          "Glucose (C₆H₁₂O₆)",
          "Glycerol (C₃H₈O₃)"
        ],
        "en": [
          "Ethanol (C₂H₅OH)",
          "Sucrose (C₁₂H₂₂O₁₁)",
          "Glucose (C₆H₁₂O₆)",
          "Glycerol (C₃H₈O₃)"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Khi đun nóng dung dịch sau thủy phân (đã trung hòa kiềm) với Cu(OH)₂, hiện tượng khẳng định đã tạo thành glucose là:",
        "en": "Heating the neutralized starch hydrolysate with Cu(OH)₂ confirms glucose by:"
      },
      "options": {
        "vi": [
          "Xuất hiện kết tủa trắng AgCl",
          "Xuất hiện kết tủa đỏ gạch của Cu₂O↓",
          "Dung dịch chuyển màu tím đen",
          "Sủi bọt khí mùi khai NH₃"
        ],
        "en": [
          "White AgCl precipitate",
          "Formation of brick-red Cu₂O↓ precipitate",
          "Dark violet solution",
          "Pungent NH₃ gas bubbles"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Phương trình hóa học biểu diễn quá trình thủy phân hoàn toàn tinh bột là:",
        "en": "Which equation represents complete hydrolysis of starch?"
      },
      "options": {
        "vi": [
          "(C₆H₁₀O₅)_n + nH₂O —(H⁺, t°)→ nC₆H₁₂O₆",
          "(C₆H₁₀O₅)_n + nO₂ → nCO₂ + nH₂O",
          "(C₆H₁₀O₅)_n → 6nC + 5nH₂O",
          "nC₆H₁₂O₆ → (C₆H₁₀O₅)_n + nH₂O"
        ],
        "en": [
          "(C₆H₁₀O₅)_n + nH₂O —(H⁺, heat)→ nC₆H₁₂O₆",
          "(C₆H₁₀O₅)_n + nO₂ → nCO₂ + nH₂O",
          "(C₆H₁₀O₅)_n → 6nC + 5nH₂O",
          "nC₆H₁₂O₆ → (C₆H₁₀O₅)_n + nH₂O"
        ]
      },
      "ans": 0
    }
  ],
  "k9_b31_protein_props": [
    {
      "q": {
        "vi": "Khi đun nóng nhẹ dung dịch lòng trắng trứng (albumin) hoặc nhỏ thêm dung dịch acid (HCl / chanh) hoặc cồn vào, hiện tượng xảy ra là:",
        "en": "Gently heating egg white (albumin) or adding acid/alcohol causes:"
      },
      "options": {
        "vi": [
          "Lòng trắng trứng hóa lỏng trong suốt như nước cất",
          "Không có bất kỳ sự thay đổi nào",
          "Protein bị đông tụ tạo các mảng kết tủa trắng đục không tan lại trong nước",
          "Dung dịch chuyển sang màu đỏ tươi và sủi bọt H₂"
        ],
        "en": [
          "Egg white turns water-clear",
          "No visible change",
          "Protein coagulates into insoluble opaque white curds",
          "Turns bright red with H₂ fizz"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Khi đốt cháy mẫu protein tự nhiên (tóc, lông gà, tơ tằm) trên đèn cồn, dấu hiệu nhận biết đặc trưng là:",
        "en": "Burning natural protein fibers (hair, wool, silk) over a flame is characterized by:"
      },
      "options": {
        "vi": [
          "Có mùi khét đặc trưng như mùi tóc/sừng cháy (khác hẳn mùi giấy cháy của sợi bông cellulose)",
          "Có mùi thơm ngọt dịu như hoa quả chín",
          "Không có mùi và để lại tro trắng tan trong nước",
          "Cháy với ngọn lửa xanh không khói như cồn"
        ],
        "en": [
          "Characteristic smell of burnt hair/horn (distinct from burning paper odor of cotton)",
          "Sweet fruity aroma",
          "Odorless with water-soluble white ash",
          "Clean blue smokeless flame"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Hiện tượng nào trong đời sống thực chất là sự đông tụ protein do nhiệt hoặc môi trường acid?",
        "en": "Which everyday phenomenon is protein coagulation by heat or acid?"
      },
      "options": {
        "vi": [
          "Chưng cất rượu gạo truyền thống",
          "Đốt cháy khí gas nấu ăn",
          "Hòa tan đường kính vào nước trà đá",
          "Luộc trứng chín, nấu riêu cua nổi gạch và làm đậu phụ bằng nước chua/muối"
        ],
        "en": [
          "Distilling rice alcohol",
          "Burning cooking gas",
          "Dissolving sugar in iced tea",
          "Boiling eggs, cooking crab soup curds, and curdling tofu with acid/salt"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Trong ống nghiệm chứa lòng trắng trứng, thêm CuSO₄ và dung dịch NaOH sẽ xuất hiện màu tím đặc trưng (phản ứng màu biuret), chứng tỏ protein có:",
        "en": "Egg white with CuSO₄ and NaOH yields a violet biuret color, proving proteins contain:"
      },
      "options": {
        "vi": [
          "Nhiều liên kết peptide (–CO–NH–)",
          "Vòng benzene không phân cực",
          "Liên kết ba C≡C",
          "Nhiều nhóm aldehyde (–CHO)"
        ],
        "en": [
          "Multiple peptide bonds (–CO–NH–)",
          "Nonpolar benzene rings",
          "C≡C triple bonds",
          "Multiple aldehyde groups"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vì sao khi đun ống nghiệm chứa dung dịch lòng trắng trứng cần hơ đều nhẹ tay thay vì đun sôi bùng?",
        "en": "Why heat an egg-white tube gently rather than boiling aggressively?"
      },
      "options": {
        "vi": [
          "Vì protein chỉ đông tụ ở đúng 150 °C",
          "Để tránh tạo khí Cl₂ độc",
          "Tránh bọt protein trào ra khỏi miệng ống và bám cháy đen khó rửa",
          "Vì đun mạnh làm protein tan trở lại"
        ],
        "en": [
          "Protein only coagulates at 150 °C",
          "Prevents Cl₂ gas",
          "Prevents foaming protein from boiling over and scorching onto the glass",
          "Strong heat redissolves protein"
        ]
      },
      "ans": 2
    }
  ],
  "h10_b6_na_mg_water": [
    {
      "q": {
        "vi": "So sánh hiện tượng khi cho mẩu Na và dải Mg (đã đánh sạch bề mặt) vào nước lạnh có phenolphthalein:",
        "en": "Comparing Na and clean Mg ribbon in cold water with phenolphthalein:"
      },
      "options": {
        "vi": [
          "Na phản ứng mãnh liệt ngay ở nhiệt độ thường làm nước hóa hồng đậm; Mg hầu như không phản ứng trong nước lạnh",
          "Cả hai đều tạo dung dịch màu xanh lam",
          "Cả hai đều không phản ứng ngay cả khi đun nóng",
          "Mg phản ứng mạnh hơn Na rất nhiều"
        ],
        "en": [
          "Na reacts violently at room temperature turning water deep pink; Mg barely reacts in cold water",
          "Both turn blue",
          "Neither reacts even when heated",
          "Mg reacts much faster than Na"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi đun nóng ống nghiệm chứa dải Mg và nước có nhỏ vài giọt phenolphthalein, hiện tượng quan sát được là:",
        "en": "Heating the tube containing Mg ribbon and water with phenolphthalein shows:"
      },
      "options": {
        "vi": [
          "Dải Mg bốc cháy ngọn lửa tím dưới nước",
          "Dung dịch chuyển sang màu vàng chanh",
          "Mg hoàn toàn trơ ngay cả ở 100 °C",
          "Sủi bọt khí H₂ rõ rệt trên bề mặt dải Mg và dung dịch chuyển sang màu hồng nhạt (tạo Mg(OH)₂ ít tan)"
        ],
        "en": [
          "Mg bursts into lilac flames underwater",
          "Turns lemon yellow",
          "Mg remains completely inert even at 100 °C",
          "Visible H₂ bubbles rise off the Mg ribbon and water turns pale pink (sparingly soluble Mg(OH)₂)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Kết luận về quy luật biến đổi tính kim loại trong cùng một chu kì (chu kì 3: Na → Mg) khi đi từ trái sang phải là:",
        "en": "What periodic trend across Period 3 (Na → Mg) does this experiment confirm?"
      },
      "options": {
        "vi": [
          "Tính kim loại giảm dần (Na mạnh hơn Mg) do điện tích hạt nhân tăng, bán kính nguyên tử giảm, khó nhường electron hơn",
          "Tính kim loại không đổi trong một chu kì",
          "Tính kim loại tăng dần từ Na đến Mg",
          "Tính phi kim giảm dần từ Na đến Mg"
        ],
        "en": [
          "Metallic character decreases (Na > Mg) as nuclear charge increases and atomic radius shrinks",
          "Constant across a period",
          "Metallic character increases from Na to Mg",
          "Nonmetallic character decreases"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học khi magnesium tác dụng với nước nóng là:",
        "en": "What is the balanced equation for Mg reacting with hot water?"
      },
      "options": {
        "vi": [
          "Mg + H₂O → MgO + H₂↑",
          "Mg + 2H₂O —(t°)→ Mg(OH)₂ + H₂↑",
          "Mg + 2H₂O → MgH₂ + O₂↑",
          "2Mg + 2H₂O → 2MgOH + H₂↑"
        ],
        "en": [
          "Mg + H₂O → MgO + H₂↑",
          "Mg + 2H₂O —(heat)→ Mg(OH)₂ + H₂↑",
          "Mg + 2H₂O → MgH₂ + O₂↑",
          "2Mg + 2H₂O → 2MgOH + H₂↑"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Vị trí của Na (Z = 11) và Mg (Z = 12) trong Bảng tuần hoàn các nguyên tố hóa học là:",
        "en": "Where are Na (Z = 11) and Mg (Z = 12) located in the Periodic Table?"
      },
      "options": {
        "vi": [
          "Cùng chu kì 3; Na thuộc nhóm IA, Mg thuộc nhóm IIA",
          "Cùng chu kì 4; nhóm IA và IB",
          "Cùng chu kì 2; nhóm IIA và IIIA",
          "Cùng nhóm IA; chu kì 2 và chu kì 3"
        ],
        "en": [
          "Both Period 3; Na in Group IA, Mg in Group IIA",
          "Both Period 4",
          "Both Period 2; Groups IIA and IIIA",
          "Both Group IA; Periods 2 and 3"
        ]
      },
      "ans": 0
    }
  ],
  "h10_b6_cl2_ki": [
    {
      "q": {
        "vi": "Khi nhỏ nước chlorine (Cl₂) vào ống nghiệm chứa dung dịch KI không màu (có thể thêm vài giọt hồ tinh bột), hiện tượng là:",
        "en": "Adding chlorine water (Cl₂) to colorless KI solution (optionally with starch paste) causes:"
      },
      "options": {
        "vi": [
          "Dung dịch chuyển sang màu vàng nâu do sinh ra I₂ (và hóa xanh tím đậm khi thêm hồ tinh bột)",
          "Dung dịch chuyển sang màu hồng cánh sen",
          "Xuất hiện kết tủa trắng tinh khiết",
          "Sủi bọt khí H₂ mạnh"
        ],
        "en": [
          "Solution turns yellow-brown as I₂ forms (and deep blue-violet if starch is added)",
          "Turns magenta-pink",
          "Pure white precipitate forms",
          "Vigorous H₂ bubbles"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng giữa Cl₂ và dung dịch KI là:",
        "en": "What is the balanced equation between Cl₂ and aqueous KI?"
      },
      "options": {
        "vi": [
          "Cl₂ + KI → KCl + I",
          "Cl₂ + 2KI → 2KCl + I₂",
          "Cl₂ + 2KI → 2KI₂ + Cl₂",
          "2Cl₂ + 2KI → 2KCl₂ + I₂"
        ],
        "en": [
          "Cl₂ + KI → KCl + I",
          "Cl₂ + 2KI → 2KCl + I₂",
          "Cl₂ + 2KI → 2KI₂ + Cl₂",
          "2Cl₂ + 2KI → 2KCl₂ + I₂"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Trong phản ứng Cl₂ + 2KI → 2KCl + I₂, vai trò của Cl₂ và I⁻ lần lượt là:",
        "en": "In Cl₂ + 2KI → 2KCl + I₂, identify the oxidizing and reducing agents:"
      },
      "options": {
        "vi": [
          "K⁺ là chất oxi hóa mạnh nhất",
          "Đây là phản ứng trao đổi không oxi hóa – khử",
          "Cl₂ là chất oxi hóa (nhận electron); I⁻ trong KI là chất khử (nhường electron)",
          "Cl₂ là chất khử; KI là chất oxi hóa"
        ],
        "en": [
          "K⁺ is the strongest oxidizer",
          "Non-redox double displacement",
          "Cl₂ is the oxidizing agent; I⁻ (in KI) is the reducing agent",
          "Cl₂ is the reducing agent; KI is the oxidizer"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Thí nghiệm Cl₂ đẩy được I₂ ra khỏi dung dịch muối KI chứng minh quy luật nào trong nhóm VIIA (Halogen)?",
        "en": "Cl₂ displacing I₂ from KI demonstrates which Group VIIA (Halogen) periodic trend?"
      },
      "options": {
        "vi": [
          "I₂ có tính oxi hóa mạnh hơn Cl₂",
          "Mọi halogen có tính oxi hóa như nhau",
          "Tính phi kim tăng dần từ F đến I",
          "Đi từ trên xuống dưới trong nhóm VIIA, tính phi kim (tính oxi hóa) giảm dần: Cl₂ > Br₂ > I₂"
        ],
        "en": [
          "I₂ is a stronger oxidizer than Cl₂",
          "All halogens have equal oxidizing power",
          "Nonmetallic character increases down the group",
          "Down Group VIIA, nonmetallic (oxidizing) strength decreases: Cl₂ > Br₂ > I₂"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vì sao thêm vài giọt hồ tinh bột giúp quan sát phản ứng Cl₂ + KI nhạy và rõ hơn nhiều?",
        "en": "Why do a few drops of starch paste make the Cl₂ + KI reaction much easier to detect?"
      },
      "options": {
        "vi": [
          "Hồ tinh bột ngăn I₂ bị hòa tan",
          "Hồ tinh bột tạo phức màu xanh tím cực đậm ngay cả khi lượng I₂ sinh ra rất nhỏ",
          "Hồ tinh bột làm tăng nồng độ khí Cl₂",
          "Hồ tinh bột phản ứng trực tiếp với KCl tạo màu xanh"
        ],
        "en": [
          "Starch precipitates Cl₂",
          "Starch forms an intense blue-violet complex even with trace amounts of generated I₂",
          "Starch increases Cl₂ concentration",
          "Starch reacts with KCl"
        ]
      },
      "ans": 1
    }
  ],
  "h10_b7_na2co3_hno3": [
    {
      "q": {
        "vi": "Khi nhỏ dung dịch HNO₃ loãng vào dung dịch Na₂CO₃, hiện tượng quan sát được là:",
        "en": "Adding dilute HNO₃ to aqueous Na₂CO₃ produces:"
      },
      "options": {
        "vi": [
          "Dung dịch chuyển màu xanh lam",
          "Không có hiện tượng gì",
          "Sủi bọt khí không màu CO₂ thoát ra mạnh từ dung dịch",
          "Xuất hiện kết tủa màu vàng đậm"
        ],
        "en": [
          "Blue solution",
          "No change",
          "Vigorous evolution of colorless CO₂ gas bubbles",
          "Deep yellow precipitate"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Phản ứng Na₂CO₃ + 2HNO₃ → 2NaNO₃ + H₂O + CO₂↑ chứng tỏ mối quan hệ độ mạnh acid giữa HNO₃ và H₂CO₃ là:",
        "en": "The reaction Na₂CO₃ + 2HNO₃ → 2NaNO₃ + H₂O + CO₂↑ demonstrates what about acid strength?"
      },
      "options": {
        "vi": [
          "Cả hai đều là hydroxide có tính base mạnh",
          "N (Z = 7) có tính kim loại mạnh hơn C (Z = 6)",
          "H₂CO₃ mạnh hơn HNO₃",
          "HNO₃ là acid mạnh hơn H₂CO₃ nên đẩy được H₂CO₃ (phân hủy thành CO₂ + H₂O) ra khỏi muối carbonate"
        ],
        "en": [
          "Both are strong bases",
          "Nitrogen is more metallic than carbon",
          "H₂CO₃ is stronger than HNO₃",
          "HNO₃ is a stronger acid than H₂CO₃ and displaces it (yielding CO₂ + H₂O) from carbonate"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "So sánh vị trí C (Z = 6) và N (Z = 7) trong chu kì 2, quy luật biến đổi tính acid của hydroxide ứng với hóa trị cao nhất là:",
        "en": "Comparing C (Z = 6) and N (Z = 7) across Period 2, how does oxoacid strength change?"
      },
      "options": {
        "vi": [
          "Từ trái sang phải trong cùng chu kì, tính phi kim tăng dần nên tính acid của hydroxide tăng dần: H₂CO₃ < HNO₃",
          "Tính acid giảm dần từ H₂CO₃ đến HNO₃",
          "Tính base tăng dần từ C đến N",
          "Không có mối liên hệ nào với vị trí trong bảng tuần hoàn"
        ],
        "en": [
          "Left to right across a period, nonmetallic character and oxoacid strength increase: H₂CO₃ < HNO₃",
          "Acid strength decreases from H₂CO₃ to HNO₃",
          "Basicity increases from C to N",
          "Unrelated to periodic position"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Muối tạo thành hòa tan trong dung dịch sau phản ứng giữa Na₂CO₃ và HNO₃ là:",
        "en": "What dissolved salt remains in solution after Na₂CO₃ reacts with HNO₃?"
      },
      "options": {
        "vi": [
          "NaNO₂ (sodium nitrite)",
          "NH₄NO₃",
          "NaNO₃ (sodium nitrate)",
          "Na₂O"
        ],
        "en": [
          "NaNO₂ (sodium nitrite)",
          "NH₄NO₃",
          "NaNO₃ (sodium nitrate)",
          "Na₂O"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Để kiểm chứng khí không màu bay lên đúng là CO₂, ta dẫn khí đó đi qua dung dịch nào?",
        "en": "Which reagent confirms the colorless gas evolved is CO₂?"
      },
      "options": {
        "vi": [
          "Hồ tinh bột",
          "Dung dịch phenolphthalein",
          "Nước vôi trong Ca(OH)₂ dư (bị vẩn đục trắng do CaCO₃↓)",
          "Dung dịch NaCl bão hòa"
        ],
        "en": [
          "Starch paste",
          "Phenolphthalein",
          "Clear limewater Ca(OH)₂ (turns milky white with CaCO₃↓)",
          "Saturated NaCl solution"
        ]
      },
      "ans": 2
    }
  ],
  "h10_b11_conductivity": [
    {
      "q": {
        "vi": "Khi nhúng hai điện cực của bộ thử tính dẫn điện 6V lần lượt vào nước cất, dung dịch đường (saccharose) và dung dịch NaCl, kết quả đèn báo là:",
        "en": "Dipping a 6V conductivity tester into distilled water, sucrose solution, and NaCl solution shows:"
      },
      "options": {
        "vi": [
          "Cả ba mẫu đều làm đèn sáng rực như nhau",
          "Cả ba mẫu đều không dẫn điện",
          "Chỉ dung dịch đường làm đèn sáng mạnh",
          "Nước cất và dung dịch đường: đèn KHÔNG sáng; dung dịch NaCl: đèn SÁNG MẠNH"
        ],
        "en": [
          "All three light brightly",
          "None conduct electricity",
          "Only sucrose conducts strongly",
          "Distilled water and sucrose: bulb OFF; NaCl solution: bulb BRIGHT"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vì sao dung dịch NaCl dẫn điện tốt còn dung dịch đường saccharose (C₁₂H₂₂O₁₁) lại không dẫn điện?",
        "en": "Why does aqueous NaCl conduct electricity well while aqueous sucrose does not?"
      },
      "options": {
        "vi": [
          "NaCl là hợp chất ion phân li hoàn toàn thành các ion tự do (Na⁺, Cl⁻) trong nước; đường là hợp chất cộng hóa trị không phân li thành ion",
          "Phân tử đường hút hết electron của pin 6V",
          "NaCl là kim loại lỏng tan trong nước",
          "Đường có khối lượng phân tử lớn hơn nên cản dòng điện"
        ],
        "en": [
          "NaCl is ionic and dissociates into free mobile ions (Na⁺, Cl⁻); sucrose is covalent and remains neutral molecules",
          "Sucrose absorbs electrons",
          "NaCl is a liquid metal",
          "Sucrose is too heavy"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "So sánh độ sáng của bóng đèn khi nhúng vào dung dịch HCl 0,1 M (acid mạnh) và CH₃COOH 0,1 M (acid yếu):",
        "en": "Compare bulb brightness in 0.1 M HCl (strong acid) vs 0.1 M CH₃COOH (weak acid):"
      },
      "options": {
        "vi": [
          "Hai dung dịch cho độ sáng hệt nhau",
          "Đèn sáng rực trong HCl 0,1 M (phân li hoàn toàn) và sáng mờ/yếu trong CH₃COOH 0,1 M (phân li một phần nhỏ)",
          "Đèn sáng mạnh hơn trong CH₃COOH",
          "Đèn tắt hoàn toàn trong cả hai dung dịch acid"
        ],
        "en": [
          "Identical brightness",
          "Bright in 0.1 M HCl (complete dissociation) and dim in 0.1 M CH₃COOH (partial dissociation)",
          "Brighter in CH₃COOH",
          "Bulb stays off in both acids"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Thao tác bắt buộc giữa hai lần thử dung dịch khác nhau bằng bộ đo dẫn điện là gì?",
        "en": "What mandatory step must be done between testing two different solutions with the conductivity probe?"
      },
      "options": {
        "vi": [
          "Nhúng vào lọ hóa chất gốc để hiệu chuẩn",
          "Chuyển thẳng sang cốc mới càng nhanh càng tốt",
          "Rút hai điện cực ra, tráng sạch bằng bình tia nước cất và thấm khô bằng giấy lọc để tránh nhiễm ion chéo",
          "Tăng điện áp lên 220 V"
        ],
        "en": [
          "Dip into the stock bottle",
          "Move directly to the next beaker",
          "Rinse both electrodes with distilled water and blot dry with filter paper to avoid ion carryover",
          "Switch to 220 V"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Chất nào sau đây là hợp chất ion nhưng ở trạng thái RẮN khan lại KHÔNG dẫn điện?",
        "en": "Which ionic solid does NOT conduct electricity in its dry crystalline state?"
      },
      "options": {
        "vi": [
          "Kim loại đồng (Cu)",
          "Than chì (graphite)",
          "Dung dịch NaOH loãng",
          "Tinh thể NaCl khan (các ion Na⁺, Cl⁻ bị giữ chặt trong mạng tinh thể không di chuyển tự do được)"
        ],
        "en": [
          "Copper metal",
          "Graphite",
          "Aqueous NaOH",
          "Dry solid NaCl crystals (ions are locked in the crystal lattice and immobile)"
        ]
      },
      "ans": 3
    }
  ],
  "h10_b15_redox": [
    {
      "q": {
        "vi": "Trong phản ứng Zn + CuSO₄ → ZnSO₄ + Cu↓, dấu hiệu nhận biết sự oxi hóa – khử xảy ra là:",
        "en": "In Zn + CuSO₄ → ZnSO₄ + Cu↓, what visible signs confirm a redox reaction?"
      },
      "options": {
        "vi": [
          "Lớp kim loại đồng màu đỏ nâu bám lên thanh kẽm và màu xanh lam của dung dịch CuSO₄ nhạt dần",
          "Dung dịch chuyển sang màu tím sẫm",
          "Tạo kết tủa trắng lắng đáy",
          "Sủi bọt khí màu vàng lục"
        ],
        "en": [
          "Reddish-brown copper coats the zinc while blue CuSO₄ fades",
          "Solution turns dark violet",
          "White precipitate settles",
          "Yellow-green gas bubbles"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Xác định chất khử và chất oxi hóa trong phản ứng Zn + CuSO₄ → ZnSO₄ + Cu:",
        "en": "Identify the reducing agent and oxidizing agent in Zn + CuSO₄ → ZnSO₄ + Cu:"
      },
      "options": {
        "vi": [
          "Cu²⁺ là chất khử; Zn là chất oxi hóa",
          "Không có sự thay đổi số oxi hóa",
          "SO₄²⁻ là chất oxi hóa chính",
          "Zn là chất khử (bị oxi hóa: Zn → Zn²⁺ + 2e); Cu²⁺ trong CuSO₄ là chất oxi hóa (bị khử: Cu²⁺ + 2e → Cu)"
        ],
        "en": [
          "Cu²⁺ is the reducer; Zn is the oxidizer",
          "No oxidation state changes",
          "SO₄²⁻ is the oxidizer",
          "Zn is the reducing agent (Zn → Zn²⁺ + 2e); Cu²⁺ is the oxidizing agent (Cu²⁺ + 2e → Cu)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phản ứng hóa học nào sau đây KHÔNG phải là phản ứng oxi hóa – khử?",
        "en": "Which of the following is NOT a redox reaction?"
      },
      "options": {
        "vi": [
          "2KMnO₄ → K₂MnO₄ + MnO₂ + O₂↑",
          "Zn + 2HCl → ZnCl₂ + H₂↑",
          "BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl (số oxi hóa mọi nguyên tố không đổi)",
          "Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓"
        ],
        "en": [
          "2KMnO₄ → K₂MnO₄ + MnO₂ + O₂↑",
          "Zn + 2HCl → ZnCl₂ + H₂↑",
          "BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl (no oxidation numbers change)",
          "Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Số oxi hóa của nguyên tố Mn trong hợp chất KMnO₄ là:",
        "en": "What is the oxidation number of Mn in KMnO₄?"
      },
      "options": {
        "vi": [
          "+6",
          "+7",
          "+4",
          "+2"
        ],
        "en": [
          "+6",
          "+7",
          "+4",
          "+2"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Trong mọi phản ứng oxi hóa – khử, nguyên tắc bảo toàn electron khẳng định:",
        "en": "In every redox reaction, electron conservation states:"
      },
      "options": {
        "vi": [
          "Tổng số mol electron chất khử nhường luôn bằng tổng số mol electron chất oxi hóa nhận",
          "Chỉ có phi kim mới nhường electron",
          "Electron bị phá hủy thành nhiệt năng",
          "Số electron nhường lớn hơn số electron nhận"
        ],
        "en": [
          "Total electrons lost by the reducing agent always equals total electrons gained by the oxidizer",
          "Only nonmetals lose electrons",
          "Electrons turn into heat",
          "Electrons lost exceed electrons gained"
        ]
      },
      "ans": 0
    }
  ],
  "h10_b17_enthalpy_neutral": [
    {
      "q": {
        "vi": "Khi trộn 50 mL HCl 1 M với 50 mL NaOH 1 M trong nhiệt lượng kế (cốc xốp cách nhiệt), nhiệt độ trên nhiệt kế 0,1 °C thay đổi thế nào?",
        "en": "Mixing 50 mL of 1 M HCl and 50 mL of 1 M NaOH in a foam calorimeter causes the thermometer to:"
      },
      "options": {
        "vi": [
          "Giảm mạnh xuống dưới 15 °C (ΔT < 0)",
          "Tăng lên khoảng 6–7 °C (ΔT > 0), chứng tỏ phản ứng trung hòa là phản ứng tỏa nhiệt (Δ_rH° < 0)",
          "Tăng vọt lên 100 °C làm sôi cốc",
          "Giữ nguyên đúng 25,0 °C không đổi"
        ],
        "en": [
          "Drop below 15 °C",
          "Rise by ~6–7 °C (ΔT > 0), proving neutralization is exothermic (Δ_rH° < 0)",
          "Boil at 100 °C",
          "Stay fixed at 25.0 °C"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Nếu hòa tan muối rắn NH₄Cl (ammonium chloride) vào nước trong nhiệt lượng kế (cốc đối chứng thu nhiệt), nhiệt kế sẽ:",
        "en": "Dissolving solid NH₄Cl in water inside the calorimeter (endothermic comparison) causes the thermometer to:"
      },
      "options": {
        "vi": [
          "Giảm xuống rõ rệt (ΔT < 0, quá trình thu nhiệt ΔH > 0)",
          "Tăng vọt giống như trung hòa HCl + NaOH",
          "Giữ nguyên không đổi",
          "Phát sáng chói lòa"
        ],
        "en": [
          "Drop noticeably (ΔT < 0, endothermic process ΔH > 0)",
          "Rise sharply like HCl + NaOH",
          "Remain unchanged",
          "Emit bright light"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Tại sao phải dùng cốc xốp có nắp đậy (nhiệt lượng kế đơn giản) thay vì cốc thủy tinh hở khi đo ΔT?",
        "en": "Why use a lidded foam cup calorimeter rather than an open glass beaker when measuring ΔT?"
      },
      "options": {
        "vi": [
          "Vì thủy tinh làm giảm nồng độ NaOH",
          "Để tránh khí H₂ thoát ra ngoài",
          "Vì cốc xốp phản ứng với HCl tạo thêm nhiệt",
          "Hạn chế tối đa sự thất thoát nhiệt ra môi trường xung quanh để giá trị ΔT đo được chính xác hơn"
        ],
        "en": [
          "Glass dilutes NaOH",
          "Traps H₂ gas",
          "Foam reacts with HCl to add heat",
          "Minimizes heat loss to the surroundings for a more accurate ΔT reading"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Dấu của biến thiên enthalpy chuẩn (Δ_rH°₂₉₈) đối với phản ứng tỏa nhiệt và phản ứng thu nhiệt lần lượt là:",
        "en": "What are the signs of standard enthalpy change (Δ_rH°₂₉₈) for exothermic vs endothermic reactions?"
      },
      "options": {
        "vi": [
          "Cả hai đều có Δ_rH° = 0",
          "Cả hai đều có Δ_rH° > 0",
          "Tỏa nhiệt: Δ_rH° < 0 ; Thu nhiệt: Δ_rH° > 0",
          "Tỏa nhiệt: Δ_rH° > 0 ; Thu nhiệt: Δ_rH° < 0"
        ],
        "en": [
          "Both equal 0",
          "Both > 0",
          "Exothermic: Δ_rH° < 0 ; Endothermic: Δ_rH° > 0",
          "Exothermic: Δ_rH° > 0 ; Endothermic: Δ_rH° < 0"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Công thức tính nhiệt lượng Q thu vào bởi dung dịch (khối lượng m, nhiệt dung riêng c ≈ 4,18 J/g·K) trong nhiệt lượng kế là:",
        "en": "What formula computes heat Q absorbed by the calorimeter solution (mass m, specific heat c ≈ 4.18 J/g·K)?"
      },
      "options": {
        "vi": [
          "Q = m / (c · ΔT)",
          "Q = m + c + ΔT",
          "Q = m · c · ΔT",
          "Q = c · ΔT / m"
        ],
        "en": [
          "Q = m / (c · ΔT)",
          "Q = m + c + ΔT",
          "Q = m · c · ΔT",
          "Q = c · ΔT / m"
        ]
      },
      "ans": 2
    }
  ],
  "h10_b19_thiosulfate_conc": [
    {
      "q": {
        "vi": "Trong thí nghiệm đo tốc độ phản ứng giữa Na₂S₂O₃ và H₂SO₄ loãng trên tờ giấy trắng có vẽ chữ X đen, chất nào gây đục che khuất chữ X?",
        "en": "In the Na₂S₂O₃ + dilute H₂SO₄ clock experiment over a black X mark, which product obscures the X?"
      },
      "options": {
        "vi": [
          "Kết tủa lưu huỳnh keo màu vàng đục (S↓)",
          "Khí SO₂ không màu",
          "Kết tủa trắng BaSO₄↓",
          "Muối Na₂SO₄ kết tinh"
        ],
        "en": [
          "Colloidal pale-yellow sulfur precipitate (S↓)",
          "Colorless SO₂ gas",
          "White BaSO₄↓",
          "Na₂SO₄ crystals"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Ba bình tam giác chứa lần lượt nồng độ Na₂S₂O₃ giảm dần (0,15 M → 0,10 M → 0,05 M) phản ứng với cùng lượng H₂SO₄. Thời gian t để che khuất chữ X thay đổi thế nào?",
        "en": "Across three flasks with decreasing Na₂S₂O₃ concentration (0.15 M → 0.10 M → 0.05 M) and equal H₂SO₄, how does the time t to obscure the X change?"
      },
      "options": {
        "vi": [
          "Nồng độ càng cao thì thời gian t càng dài (t₁ > t₂ > t₃)",
          "Nồng độ càng cao thì thời gian t càng ngắn (t₁ < t₂ < t₃), tức tốc độ phản ứng càng nhanh",
          "Chỉ bình 0,05 M mới tạo kết tủa S",
          "Thời gian che khuất chữ X bằng nhau ở cả 3 bình"
        ],
        "en": [
          "Higher concentration gives longer time",
          "Higher concentration gives shorter time (t₁ < t₂ < t₃), meaning faster reaction rate",
          "Only 0.05 M clouds over",
          "All three take equal time"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Phương trình hóa học đúng của phản ứng giữa sodium thiosulfate và sulfuric acid loãng là:",
        "en": "What is the balanced equation between sodium thiosulfate and dilute sulfuric acid?"
      },
      "options": {
        "vi": [
          "Na₂S₂O₃ + 2H₂SO₄ → 2NaHSO₄ + 2S↓",
          "2Na₂S₂O₃ + H₂SO₄ → Na₂S₄O₆ + Na₂SO₄",
          "Na₂S₂O₃ + H₂SO₄ → Na₂SO₄ + S↓ + SO₂↑ + H₂O",
          "Na₂S₂O₃ + H₂SO₄ → Na₂SO₄ + H₂S↑ + O₂"
        ],
        "en": [
          "Na₂S₂O₃ + 2H₂SO₄ → 2NaHSO₄ + 2S↓",
          "2Na₂S₂O₃ + H₂SO₄ → Na₂S₄O₆ + Na₂SO₄",
          "Na₂S₂O₃ + H₂SO₄ → Na₂SO₄ + S↓ + SO₂↑ + H₂O",
          "Na₂S₂O₃ + H₂SO₄ → Na₂SO₄ + H₂S↑ + O₂"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao cần pha thêm nước cất vào bình 2 và bình 3 để tổng thể tích dung dịch trong cả 3 bình tam giác bằng nhau?",
        "en": "Why add distilled water to flasks 2 and 3 so total liquid volume is identical across all three flasks?"
      },
      "options": {
        "vi": [
          "Để hòa tan bớt kết tủa lưu huỳnh",
          "Để khử mùi khí SO₂ hoàn toàn",
          "Để làm nguội phản ứng tỏa nhiệt mạnh",
          "Để giữ chiều cao cột chất lỏng giống nhau khi nhìn thẳng từ trên xuống chữ X và giữ nguyên nồng độ H₂SO₄"
        ],
        "en": [
          "Dissolves sulfur",
          "Eliminates SO₂ odor",
          "Cools an explosive reaction",
          "Keeps liquid column depth equal when viewing the X from above and keeps H₂SO₄ concentration constant"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Tốc độ tương đối của phản ứng trong thí nghiệm dấu chữ X tỉ lệ thuận với đại lượng nào?",
        "en": "In the disappearing-X clock reaction, relative reaction rate is directly proportional to:"
      },
      "options": {
        "vi": [
          "Thể tích nước cất thêm vào",
          "1 / t (nghịch đảo của thời gian che khuất chữ X)",
          "t²",
          "t (thời gian càng lớn tốc độ càng lớn)"
        ],
        "en": [
          "Added distilled water volume",
          "1 / t (reciprocal of the time to obscure the X)",
          "t²",
          "t directly"
        ]
      },
      "ans": 1
    }
  ],
  "h10_b19_mg_water_temp": [
    {
      "q": {
        "vi": "So sánh hiện tượng khi cho hai dải Mg giống nhau vào cốc nước lạnh (25 °C) và cốc nước nóng (~72 °C) có phenolphthalein:",
        "en": "Comparing identical Mg ribbons in cold (25 °C) vs hot (~72 °C) water with phenolphthalein:"
      },
      "options": {
        "vi": [
          "Nước nóng ngăn Mg phản ứng",
          "Cốc nước nóng sủi bọt khí H₂ rõ rệt và nhanh chóng chuyển hồng; cốc nước lạnh hầu như không sủi bọt",
          "Cốc nước lạnh sủi bọt nhanh hơn",
          "Cả hai cốc chuyển sang màu xanh lam"
        ],
        "en": [
          "Hot water inhibits Mg",
          "Hot water evolves clear H₂ bubbles and turns pink quickly; cold water shows virtually no bubbling",
          "Cold water bubbles faster",
          "Both turn blue"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Theo quy tắc Van’t Hoff, nếu hệ số nhiệt độ γ = 2 và tăng nhiệt độ thêm 30 °C thì tốc độ phản ứng tăng khoảng:",
        "en": "By Van’t Hoff’s rule, if temperature coefficient γ = 2 and temperature rises by 30 °C, the rate increases by roughly:"
      },
      "options": {
        "vi": [
          "2³ = 8 lần",
          "2 + 3 = 5 lần",
          "2 × 3 = 6 lần",
          "2² = 4 lần"
        ],
        "en": [
          "2³ = 8 times",
          "2 + 3 = 5 times",
          "2 × 3 = 6 times",
          "2² = 4 times"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Màu hồng xuất hiện quanh dải Mg trong nước nóng chứng minh sản phẩm tan một phần mang tính base là:",
        "en": "The pink color around Mg in hot water confirms formation of which slightly soluble base?"
      },
      "options": {
        "vi": [
          "NaOH",
          "MgO₂",
          "MgH₂",
          "Mg(OH)₂"
        ],
        "en": [
          "NaOH",
          "MgO₂",
          "MgH₂",
          "Mg(OH)₂"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Trước khi làm thí nghiệm, việc dùng giấy nhám đánh sạch dải Mg nhằm mục đích gì?",
        "en": "Why sand/clean the Mg ribbon before placing it in water?"
      },
      "options": {
        "vi": [
          "Loại bỏ lớp màng oxide MgO thụ động bám ngoài bề mặt giúp kim loại Mg tiếp xúc trực tiếp với nước",
          "Chuyển Mg thành hợp kim Al–Mg",
          "Tạo lớp sơn bảo vệ cho Mg",
          "Làm tăng khối lượng dải Mg"
        ],
        "en": [
          "Removes the passivating MgO oxide layer so fresh Mg contacts water directly",
          "Alloys Mg with Al",
          "Adds protective coating",
          "Increases Mg mass"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Đại lượng nào sau đây KHÔNG thay đổi khi tăng nhiệt độ của phản ứng hóa học?",
        "en": "Which factor does NOT change when simply raising the temperature of a reaction?"
      },
      "options": {
        "vi": [
          "Hằng số tốc độ k",
          "Năng lượng hoạt hóa E_a của phản ứng (chỉ chất xúc tác mới làm giảm E_a)",
          "Động năng trung bình của phân tử",
          "Tần số va chạm hiệu quả"
        ],
        "en": [
          "Rate constant k",
          "Activation energy E_a (only a catalyst lowers E_a)",
          "Average kinetic energy of molecules",
          "Effective collision frequency"
        ]
      },
      "ans": 1
    }
  ],
  "h10_b19_surface_caco3": [
    {
      "q": {
        "vi": "So sánh tốc độ thoát khí CO₂ khi cho 1,0 g CaCO₃ dạng bột mịn và 1,0 g CaCO₃ dạng viên lớn tác dụng với cùng thể tích HCl 0,5 M:",
        "en": "Comparing CO₂ evolution from 1.0 g powdered vs 1.0 g lump CaCO₃ in equal volumes of 0.5 M HCl:"
      },
      "options": {
        "vi": [
          "Dạng bột không phản ứng với HCl 0,5 M",
          "Ống chứa CaCO₃ dạng bột mịn phản ứng mãnh liệt hơn và kết thúc nhanh hơn rõ rệt",
          "Ống chứa viên lớn kết thúc nhanh hơn",
          "Cả hai kết thúc cùng một thời điểm"
        ],
        "en": [
          "Powder does not react with 0.5 M HCl",
          "Powdered CaCO₃ reacts much more vigorously and finishes sooner",
          "Lumps finish sooner",
          "Both finish simultaneously"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Vì sao chọn dung dịch HCl nồng độ vừa phải (0,5 M) trong thí nghiệm khảo sát diện tích bề mặt CaCO₃?",
        "en": "Why use moderate 0.5 M HCl for the CaCO₃ surface-area experiment?"
      },
      "options": {
        "vi": [
          "Vì HCl 0,5 M không sinh ra khí CO₂",
          "Vì HCl đặc không tác dụng với CaCO₃",
          "Để phản ứng diễn ra đủ rõ để quan sát và bấm giờ so sánh, tránh bọt khí CO₂ trào mạnh ra khỏi ống nghiệm",
          "Vì HCl 0,5 M có màu xanh dễ nhìn"
        ],
        "en": [
          "0.5 M HCl yields no CO₂",
          "Conc. HCl cannot react with CaCO₃",
          "Provides clearly observable, measurable rates without violent foam overflow",
          "0.5 M HCl is blue"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Trong phương trình tốc độ phản ứng dị thể rắn–lỏng, tăng diện tích tiếp xúc làm tăng tốc độ vì:",
        "en": "In solid–liquid heterogeneous kinetics, increasing surface area raises the rate because:"
      },
      "options": {
        "vi": [
          "Nồng độ acid HCl tự tăng theo",
          "Nhiệt độ dung dịch tăng trước khi trộn",
          "HCl chuyển thành chất xúc tác",
          "Số nguyên tử/ion trên bề mặt tiếp xúc đồng thời với phân tử acid tăng lên gấp nhiều lần"
        ],
        "en": [
          "HCl concentration rises automatically",
          "Initial temperature rises before mixing",
          "HCl becomes a catalyst",
          "Far more surface ions simultaneously contact acid particles"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Trong công nghiệp sản xuất vôi hoặc xi măng, biện pháp tăng diện tích bề mặt được áp dụng là:",
        "en": "How is surface area optimization applied in lime or cement kilns?"
      },
      "options": {
        "vi": [
          "Nghiền nhỏ nguyên liệu đá vôi và than đá thành hạt mịn/bột trước khi nung trộn",
          "Ngâm đá vôi trong dầu hỏa",
          "Hạ nhiệt độ lò xuống dưới 100 °C",
          "Ép đá vôi thành tảng càng lớn càng tốt"
        ],
        "en": [
          "Crushing/grinding limestone and coal into fine powder before firing",
          "Soaking limestone in oil",
          "Lowering kiln temp below 100 °C",
          "Compressing limestone into huge blocks"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Nếu giữ nguyên HCl dư nhưng tăng gấp đôi khối lượng đá vôi dạng viên lớn (thành 2 viên giống nhau), tổng thể tích CO₂ tạo ra sẽ:",
        "en": "With excess HCl, doubling the lump CaCO₃ mass (two identical lumps) affects final CO₂ volume how?"
      },
      "options": {
        "vi": [
          "Bằng không",
          "Tăng gấp đôi",
          "Giữ nguyên không đổi",
          "Giảm một nửa"
        ],
        "en": [
          "Becomes zero",
          "Doubles",
          "Stays unchanged",
          "Halves"
        ]
      },
      "ans": 1
    }
  ],
  "h10_b19_catalyst_h2o2": [
    {
      "q": {
        "vi": "Chất xúc tác làm tăng tốc độ phản ứng phân hủy H₂O₂ 10% theo cơ chế cốt lõi nào?",
        "en": "By what fundamental mechanism does a catalyst accelerate 10% H₂O₂ decomposition?"
      },
      "options": {
        "vi": [
          "Làm tăng nhiệt độ môi trường lên trên 100 °C",
          "Tăng năng lượng hoạt hóa của phản ứng",
          "Mở ra con đường phản ứng mới có năng lượng hoạt hóa (E_a) thấp hơn",
          "Làm tăng nồng độ H₂O₂ từ 10% lên 30%"
        ],
        "en": [
          "Heats the surroundings above 100 °C",
          "Increases activation energy",
          "Provides an alternative reaction pathway with a lower activation energy (E_a)",
          "Raises H₂O₂ concentration to 30%"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Trong thí nghiệm H₂O₂ 10% + MnO₂, hiện tượng đúng và cách nhận biết khí thoát ra là:",
        "en": "In 10% H₂O₂ + MnO₂, what is the accurate observation and gas test?"
      },
      "options": {
        "vi": [
          "Sủi bọt khí không màu O₂ dữ dội làm bùng cháy que đóm còn tàn đỏ",
          "Tạo cột khói trắng dày đặc làm đục nước vôi trong",
          "Dung dịch hóa tím và tỏa khí H₂",
          "Bột MnO₂ tan hết thành dung dịch không màu"
        ],
        "en": [
          "Vigorous colorless O₂ bubbles that re-ignite a glowing splint",
          "Dense white smoke clouding limewater",
          "Purple solution evolving H₂",
          "MnO₂ dissolves completely"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Ngoài bột MnO₂ vô cơ, chất xúc tác sinh học (enzyme) tự nhiên nào trong khoai tây sống hoặc gan cũng phân hủy mạnh H₂O₂?",
        "en": "Besides inorganic MnO₂, which natural biological enzyme (e.g., in raw potato or liver) rapidly decomposes H₂O₂?"
      },
      "options": {
        "vi": [
          "Muối ăn NaCl",
          "Đường saccharose",
          "Enzyme amylase",
          "Enzyme catalase"
        ],
        "en": [
          "Sodium chloride",
          "Sucrose",
          "Amylase enzyme",
          "Catalase enzyme"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Tại sao lọ dung dịch H₂O₂ (oxygen già) thường được bảo quản trong chai tối màu, nơi thoáng mát?",
        "en": "Why is aqueous H₂O₂ stored in dark bottles in a cool place?"
      },
      "options": {
        "vi": [
          "Ánh sáng và nhiệt độ cao thúc đẩy H₂O₂ tự phân hủy dần thành H₂O và O₂ làm giảm nồng độ",
          "Chai trong suốt phản ứng hóa học với H₂O₂",
          "Để tránh H₂O₂ hấp thụ khí CO₂",
          "Ánh sáng làm H₂O₂ đóng băng"
        ],
        "en": [
          "Light and heat accelerate self-decomposition into H₂O and O₂, lowering concentration",
          "Clear glass reacts with H₂O₂",
          "Prevents CO₂ absorption",
          "Light freezes H₂O₂"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Tính chất nào sau đây KHÔNG đúng về chất xúc tác hóa học?",
        "en": "Which statement about a chemical catalyst is FALSE?"
      },
      "options": {
        "vi": [
          "Chất xúc tác làm giảm năng lượng hoạt hóa E_a",
          "Một lượng nhỏ xúc tác có thể tăng tốc phản ứng rất nhiều lần",
          "Chất xúc tác bị tiêu hao hết sau khi phản ứng kết thúc và làm thay đổi Δ_rH của phản ứng",
          "Chất xúc tác không bị tiêu hao sau phản ứng"
        ],
        "en": [
          "A catalyst lowers activation energy E_a",
          "A small amount greatly accelerates the rate",
          "A catalyst is completely consumed and alters the reaction enthalpy Δ_rH",
          "A catalyst is not consumed"
        ]
      },
      "ans": 2
    }
  ],
  "h10_b21_cl2_bleach": [
    {
      "q": {
        "vi": "Đặt hai mẩu giấy màu (hoặc giấy quỳ tím): một mẩu KHÔ và một mẩu ẨM vào hai bình chứa khí Cl₂ khô. Hiện tượng đúng là:",
        "en": "Placing a DRY vs a MOIST colored/litmus strip into separate flasks of dry Cl₂ gas shows:"
      },
      "options": {
        "vi": [
          "Cả hai mẩu đều không đổi màu",
          "Mẩu giấy KHÔ mất màu nhanh hơn mẩu giấy ẨM",
          "Mẩu giấy ẨM mất màu nhanh chóng (bị tẩy trắng); mẩu giấy KHÔ hầu như không bị mất màu",
          "Cả hai mẩu chuyển sang màu xanh dương đậm"
        ],
        "en": [
          "Neither strip changes",
          "The dry strip bleaches faster",
          "The MOIST strip bleaches rapidly; the DRY strip stays virtually unchanged",
          "Both turn deep blue"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Chất nào sinh ra khi Cl₂ gặp nước trên giấy ẩm đóng vai trò trực tiếp tẩy màu?",
        "en": "Which species formed when Cl₂ meets moisture on wet paper is the actual bleaching agent?"
      },
      "options": {
        "vi": [
          "Muối NaCl",
          "Hypochlorous acid (HClO) có tính oxi hóa rất mạnh",
          "Khí HCl khô",
          "Phân tử nước H₂O"
        ],
        "en": [
          "NaCl salt",
          "Hypochlorous acid (HClO), a potent oxidizing agent",
          "Dry HCl gas",
          "Water molecules"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Phương trình phản ứng thuận nghịch giữa khí Cl₂ và nước là:",
        "en": "What is the reversible equation between Cl₂ gas and water?"
      },
      "options": {
        "vi": [
          "Cl₂ + H₂O ⇌ HCl + HClO",
          "Cl₂ + 2H₂O → H₂ + 2HClO",
          "2Cl₂ + 2H₂O → 4HClO",
          "Cl₂ + H₂O → 2HCl + O₂"
        ],
        "en": [
          "Cl₂ + H₂O ⇌ HCl + HClO",
          "Cl₂ + 2H₂O → H₂ + 2HClO",
          "2Cl₂ + 2H₂O → 4HClO",
          "Cl₂ + H₂O → 2HCl + O₂"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi đặt giấy quỳ tím ẨM vào bình khí Cl₂, diễn biến màu sắc chính xác theo trình tự thời gian là:",
        "en": "Placing MOIST purple litmus paper into Cl₂ shows what exact color sequence?"
      },
      "options": {
        "vi": [
          "Quỳ tím hóa xanh rồi hóa tím lại",
          "Quỳ tím chuyển sang màu đen vĩnh viễn",
          "Quỳ tím chỉ hóa đỏ và giữ đỏ mãi mãi",
          "Quỳ tím hóa đỏ (do HCl) rồi nhanh chóng bị mất màu trắng (do HClO tẩy màu)"
        ],
        "en": [
          "Turns blue then back to purple",
          "Turns permanently black",
          "Stays red indefinitely",
          "Turns red first (from HCl) then quickly bleaches white (from HClO)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Ứng dụng thực tiễn của tính oxi hóa mạnh của HClO và muối ClO⁻ (nước Javel, clorua vôi) là:",
        "en": "What is the practical application of the oxidizing power of HClO and ClO⁻ (bleach)?"
      },
      "options": {
        "vi": [
          "Làm nhiên liệu đốt cho tên lửa",
          "Làm chất tạo ngọt thực phẩm",
          "Khử trùng nước sinh hoạt, sát khuẩn và tẩy trắng vải sợi, bột giấy",
          "Làm chất bảo quản kim loại chống ăn mòn"
        ],
        "en": [
          "Rocket fuel",
          "Food sweetener",
          "Disinfecting drinking water, sanitizing, and bleaching fabrics/paper pulp",
          "Metal anti-corrosion coating"
        ]
      },
      "ans": 2
    }
  ],
  "h10_b21_halogen_disp": [
    {
      "q": {
        "vi": "Trong thí nghiệm chứng minh thứ tự tính oxi hóa Cl₂ > Br₂ > I₂, nhỏ nước Cl₂ vào NaBr và nhỏ nước Br₂ vào NaI (hoặc KI) sẽ thấy:",
        "en": "Adding Cl₂ water to NaBr and Br₂ water to NaI/KI respectively produces:"
      },
      "options": {
        "vi": [
          "Ống NaBr chuyển vàng cam (sinh Br₂); ống NaI chuyển vàng nâu (sinh I₂, hóa xanh tím với hồ tinh bột)",
          "Cả hai ống đều tạo kết tủa trắng",
          "Chỉ ống NaBr phản ứng còn ống NaI không phản ứng",
          "Cả hai ống đều mất màu không phản ứng"
        ],
        "en": [
          "NaBr turns orange-amber (Br₂ formed); NaI turns yellow-brown (I₂ formed, blue-violet with starch)",
          "Both form white precipitates",
          "Only NaBr reacts",
          "Both stay colorless"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Ống đối chứng thứ 4 (nhỏ nước Br₂ vào dung dịch NaCl) không đổi màu phản ứng nhằm khẳng định điều gì?",
        "en": "What does the 4th control tube (Br₂ water + NaCl, showing no displacement) prove?"
      },
      "options": {
        "vi": [
          "Br₂ chỉ phản ứng với kim loại kiềm",
          "Cl₂ có tính oxi hóa yếu hơn Br₂",
          "NaCl không tan trong nước",
          "Br₂ có tính oxi hóa yếu hơn Cl₂ nên không thể đẩy Cl₂ ra khỏi muối NaCl"
        ],
        "en": [
          "Br₂ only reacts with alkali metals",
          "Cl₂ is weaker than Br₂",
          "NaCl is insoluble",
          "Br₂ is a weaker oxidizer than Cl₂ and cannot displace Cl₂ from NaCl"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phương trình hóa học nào sau đây KHÔNG xảy ra?",
        "en": "Which halogen displacement reaction does NOT occur?"
      },
      "options": {
        "vi": [
          "I₂ + 2NaBr → 2NaI + Br₂",
          "Cl₂ + 2NaBr → 2NaCl + Br₂",
          "Cl₂ + 2NaI → 2NaCl + I₂",
          "Br₂ + 2NaI → 2NaBr + I₂"
        ],
        "en": [
          "I₂ + 2NaBr → 2NaI + Br₂",
          "Cl₂ + 2NaBr → 2NaCl + Br₂",
          "Cl₂ + 2NaI → 2NaCl + I₂",
          "Br₂ + 2NaI → 2NaBr + I₂"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Nếu lắc thêm một ít hexane (dung môi hữu cơ không phân cực) vào ống chứa sản phẩm I₂ trong nước, lớp hexane ở trên sẽ có màu gì?",
        "en": "Shaking nonpolar hexane with aqueous I₂ turns the upper hexane layer what color?"
      },
      "options": {
        "vi": [
          "Màu xanh lam",
          "Màu đen đặc",
          "Màu tím hồng đặc trưng của I₂ tan tốt trong dung môi không phân cực",
          "Không màu hoàn toàn"
        ],
        "en": [
          "Royal blue",
          "Jet black",
          "Characteristic violet-pink of I₂ dissolved in nonpolar solvent",
          "Completely colorless"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Sắp xếp các đơn chất halogen theo chiều giảm dần tính oxi hóa:",
        "en": "Arrange the elemental halogens in order of DECREASING oxidizing strength:"
      },
      "options": {
        "vi": [
          "F₂ > Cl₂ > Br₂ > I₂",
          "Cl₂ > F₂ > Br₂ > I₂",
          "Br₂ > Cl₂ > F₂ > I₂",
          "I₂ > Br₂ > Cl₂ > F₂"
        ],
        "en": [
          "F₂ > Cl₂ > Br₂ > I₂",
          "Cl₂ > F₂ > Br₂ > I₂",
          "Br₂ > Cl₂ > F₂ > I₂",
          "I₂ > Br₂ > Cl₂ > F₂"
        ]
      },
      "ans": 0
    }
  ],
  "h10_b22_hcl_zn_cu": [
    {
      "q": {
        "vi": "Khi cho hạt Zn và mẩu dây Cu vào hai ống nghiệm chứa dung dịch HCl loãng, hiện tượng xảy ra là:",
        "en": "Placing Zn granules and Cu wire into separate tubes of dilute HCl shows:"
      },
      "options": {
        "vi": [
          "Cả hai ống đều sủi bọt khí H₂",
          "Ống chứa Zn sủi bọt khí không màu H₂ mạnh và Zn tan dần; ống chứa Cu không có phản ứng",
          "Ống chứa Zn tạo kết tủa trắng ngay lập tức",
          "Ống chứa Cu tạo dung dịch màu xanh lam"
        ],
        "en": [
          "Both tubes fizz H₂",
          "Zn tube fizzes colorless H₂ vigorously as Zn dissolves; Cu tube shows no reaction",
          "Zn instantly forms white precipitate",
          "Cu forms a blue solution"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Trong phản ứng Zn + 2HCl → ZnCl₂ + H₂↑, nguyên tố nào thể hiện tính oxi hóa của dung dịch HCl?",
        "en": "In Zn + 2HCl → ZnCl₂ + H₂↑, which species accounts for the oxidizing property of HCl?"
      },
      "options": {
        "vi": [
          "Ion H⁺ (nhận 2 electron tạo phân tử H₂)",
          "Phân tử H₂O",
          "Ion Cl⁻ (nhường electron tạo Cl₂)",
          "Ion Zn²⁺"
        ],
        "en": [
          "H⁺ ion (gains electrons to form H₂)",
          "Water molecules",
          "Cl⁻ ion (loses electrons to form Cl₂)",
          "Zn²⁺ ion"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Ở điều kiện tiêu chuẩn (25 °C, 1 bar), cho 6,5 g Zn (M = 65) tác dụng hoàn toàn với HCl dư thu được thể tích khí H₂ là:",
        "en": "At standard conditions (24.79 L/mol), 6.5 g Zn (M = 65) in excess HCl yields what volume of H₂?"
      },
      "options": {
        "vi": [
          "4,958 L (0,2 mol H₂)",
          "1,2395 L (0,05 mol H₂)",
          "24,79 L (1,0 mol H₂)",
          "2,479 L (0,1 mol H₂)"
        ],
        "en": [
          "4.958 L (0.2 mol H₂)",
          "1.2395 L (0.05 mol H₂)",
          "24.79 L (1.0 mol H₂)",
          "2.479 L (0.1 mol H₂)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Thế điện cực chuẩn E°(Cu²⁺/Cu) = +0,34 V > E°(2H⁺/H₂) = 0,00 V giải thích điều gì?",
        "en": "What does E°(Cu²⁺/Cu) = +0.34 V > E°(2H⁺/H₂) = 0.00 V explain?"
      },
      "options": {
        "vi": [
          "Kim loại Cu không khử được ion H⁺ thành H₂ trong dung dịch HCl loãng",
          "Cu dễ bị ăn mòn trong nước cất",
          "H₂ không thể khử CuO ở nhiệt độ cao",
          "Cu phản ứng mãnh liệt với HCl loãng"
        ],
        "en": [
          "Copper cannot reduce H⁺ to H₂ in dilute HCl",
          "Cu corrodes rapidly in pure water",
          "H₂ cannot reduce hot CuO",
          "Cu reacts violently with dilute HCl"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Ngoài tính acid mạnh (do H⁺), dung dịch HCl đặc còn có tính khử (do Cl⁻) khi tác dụng với chất oxi hóa mạnh nào sau đây?",
        "en": "Besides acidity (H⁺), conc. HCl exhibits reducing power (via Cl⁻) when reacting with which strong oxidizer?"
      },
      "options": {
        "vi": [
          "Dung dịch NaOH",
          "KMnO₄ hoặc MnO₂ (giải phóng khí Cl₂ màu vàng lục)",
          "Đá vôi CaCO₃",
          "Kim loại Zn"
        ],
        "en": [
          "NaOH solution",
          "KMnO₄ or MnO₂ (evolving yellow-green Cl₂ gas)",
          "Limestone CaCO₃",
          "Zinc metal"
        ]
      },
      "ans": 1
    }
  ],
  "h10_b22_hcl_nahco3": [
    {
      "q": {
        "vi": "Khi nhỏ dung dịch HCl vào ống nghiệm chứa bột NaHCO₃ (baking soda), hiện tượng quan sát được là:",
        "en": "Adding HCl to solid NaHCO₃ (baking soda) produces:"
      },
      "options": {
        "vi": [
          "Sủi bọt khí không màu CO₂ rất mãnh liệt và bột rắn tan nhanh",
          "Dung dịch chuyển sang màu tím hồng",
          "Tạo khí màu vàng lục có mùi hắc",
          "Xuất hiện kết tủa trắng lắng xuống đáy"
        ],
        "en": [
          "Vigorous colorless CO₂ effervescence as the powder dissolves rapidly",
          "Solution turns violet-pink",
          "Yellow-green pungent gas",
          "White precipitate settles"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng giữa HCl và NaHCO₃ là:",
        "en": "What is the balanced equation between HCl and NaHCO₃?"
      },
      "options": {
        "vi": [
          "NaHCO₃ + 2HCl → NaCl₂ + H₂O + CO₂",
          "NaHCO₃ + HCl → NaOH + CO₂↑",
          "2NaHCO₃ + HCl → Na₂CO₃ + H₂O + Cl₂",
          "NaHCO₃ + HCl → NaCl + H₂O + CO₂↑"
        ],
        "en": [
          "NaHCO₃ + 2HCl → NaCl₂ + H₂O + CO₂",
          "NaHCO₃ + HCl → NaOH + CO₂↑",
          "2NaHCO₃ + HCl → Na₂CO₃ + H₂O + Cl₂",
          "NaHCO₃ + HCl → NaCl + H₂O + CO₂↑"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nhờ phản ứng trung hòa nhanh với HCl mà không tạo môi trường kiềm quá mạnh, NaHCO₃ thường được ứng dụng trong y học để:",
        "en": "Because NaHCO₃ gently neutralizes HCl without strong causticity, it is used medically as:"
      },
      "options": {
        "vi": [
          "Thuốc giảm đau dạ dày (trung hòa bớt lượng acid HCl dư trong dịch vị)",
          "Chất sát trùng vết thương hở thay cồn",
          "Chất bổ sung sắt cho máu",
          "Thuốc gây mê hô hấp"
        ],
        "en": [
          "An antacid to neutralize excess stomach HCl",
          "Wound antiseptic replacing alcohol",
          "Iron blood supplement",
          "Inhaled anesthetic"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Để thử khí không màu sinh ra từ NaHCO₃ + HCl, ta có thể lắp ống dẫn khí sục vào bình chứa:",
        "en": "To verify the colorless gas from NaHCO₃ + HCl, bubble it through:"
      },
      "options": {
        "vi": [
          "Dung dịch hồ tinh bột",
          "Nước cất nguyên chất",
          "Nước vôi trong Ca(OH)₂ (xuất hiện vẩn đục trắng CaCO₃↓)",
          "Dung dịch AgNO₃"
        ],
        "en": [
          "Starch paste",
          "Pure distilled water",
          "Clear limewater Ca(OH)₂ (turns milky white with CaCO₃↓)",
          "AgNO₃ solution"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "So với cùng số mol CaCO₃, phản ứng giữa NaHCO₃ rắn và HCl cần tỉ lệ mol HCl là bao nhiêu?",
        "en": "Compared to an equal mole amount of CaCO₃, what HCl : NaHCO₃ molar ratio is needed?"
      },
      "options": {
        "vi": [
          "1 : 1 (ít hơn một nửa so với tỉ lệ 2 : 1 của CaCO₃)",
          "3 : 1",
          "1 : 2",
          "2 : 1"
        ],
        "en": [
          "1 : 1 (half the 2 : 1 ratio required by CaCO₃)",
          "3 : 1",
          "1 : 2",
          "2 : 1"
        ]
      },
      "ans": 0
    }
  ],
  "h10_b22_halide_test": [
    {
      "q": {
        "vi": "Nhỏ dung dịch AgNO₃ lần lượt vào 4 ống nghiệm chứa NaF, NaCl, NaBr, NaI (đã acid hóa nhẹ bằng HNO₃), hiện tượng chính xác theo thứ tự là:",
        "en": "Adding AgNO₃ to acidified NaF, NaCl, NaBr, and NaI yields what exact sequence?"
      },
      "options": {
        "vi": [
          "NaF tạo kết tủa vàng đậm; NaI không tạo kết tủa",
          "Cả 4 ống đều tạo kết tủa trắng giống nhau",
          "NaF: không kết tủa; NaCl: kết tủa trắng (AgCl); NaBr: vàng nhạt (AgBr); NaI: vàng đậm (AgI)",
          "NaCl không kết tủa; chỉ NaBr và NaI có kết tủa"
        ],
        "en": [
          "NaF gives deep yellow; NaI gives none",
          "All four form identical white precipitates",
          "NaF: no precipitate; NaCl: white AgCl; NaBr: pale yellow AgBr; NaI: deep yellow AgI",
          "NaCl gives none; only NaBr and NaI precipitate"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao ống nghiệm chứa NaF không xuất hiện kết tủa khi nhỏ dung dịch AgNO₃?",
        "en": "Why does NaF form NO precipitate upon adding AgNO₃?"
      },
      "options": {
        "vi": [
          "Vì AgF bay hơi thành khí ngay lập tức",
          "Vì muối silver fluoride (AgF) tan tốt trong nước, khác với AgCl, AgBr, AgI đều không tan",
          "Vì ion F⁻ không mang điện tích",
          "Vì AgNO₃ bị phân hủy bởi NaF"
        ],
        "en": [
          "AgF evaporates immediately",
          "Silver fluoride (AgF) is water-soluble, unlike insoluble AgCl, AgBr, and AgI",
          "F⁻ carries no charge",
          "NaF decomposes AgNO₃"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Vai trò của vài giọt HNO₃ loãng (acid hóa) trước khi nhỏ AgNO₃ để nhận biết ion halide là gì?",
        "en": "Why acidify the sample with dilute HNO₃ before adding AgNO₃ to test halides?"
      },
      "options": {
        "vi": [
          "Loại bỏ các ion gây nhiễu như CO₃²⁻, OH⁻, PO₄³⁻ (vì chúng cũng tạo kết tủa với Ag⁺ nhưng tan trong HNO₃)",
          "Đổi màu nền dung dịch sang tối",
          "Tạo thêm ion Cl⁻ cho ống nghiệm",
          "Làm tan kết tủa AgCl để dễ quan sát AgI"
        ],
        "en": [
          "Removes interfering ions like CO₃²⁻, OH⁻, PO₄³⁻ whose Ag⁺ precipitates dissolve in HNO₃",
          "Darkens the background",
          "Adds extra Cl⁻",
          "Dissolves AgCl"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Màu sắc kết tủa AgCl → AgBr → AgI đậm dần theo chiều nào?",
        "en": "How does silver halide precipitate color shift from AgCl → AgBr → AgI?"
      },
      "options": {
        "vi": [
          "Vàng đậm → Vàng nhạt → Trắng",
          "Đen → Xám → Trắng",
          "Đỏ → Xanh → Tím",
          "Trắng (AgCl) → Vàng nhạt (AgBr) → Vàng đậm (AgI)"
        ],
        "en": [
          "Deep yellow → Pale yellow → White",
          "Black → Grey → White",
          "Red → Blue → Violet",
          "White (AgCl) → Pale yellow (AgBr) → Deep yellow (AgI)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Khi đặt nền tối phía sau giá ống nghiệm trong bài nhận biết ion halide, mục đích sư phạm là:",
        "en": "Why place a dark backdrop behind the rack during the halide precipitate test?"
      },
      "options": {
        "vi": [
          "Làm tăng nhiệt độ ống nghiệm",
          "Ngăn không cho phản ứng xảy ra",
          "Tăng độ tương phản giúp phân biệt rõ sắc độ giữa trắng (AgCl), vàng nhạt (AgBr) và vàng đậm (AgI)",
          "Thay thế hoàn toàn thuốc thử HNO₃"
        ],
        "en": [
          "Warms the tubes",
          "Prevents reaction",
          "Boosts visual contrast to distinguish white (AgCl), pale yellow (AgBr), and deep yellow (AgI)",
          "Replaces HNO₃"
        ]
      },
      "ans": 2
    }
  ],
  "h11_b1_no2_equil": [
    {
      "q": {
        "vi": "Xét cân bằng 2NO₂ (nâu đỏ) ⇌ N₂O₄ (không màu) có Δ_rH°₂₉₈ = −58 kJ. Khi ngâm ống chứa khí vào chậu nước đá (0 °C), màu khí thay đổi thế nào?",
        "en": "For 2NO₂ (brown) ⇌ N₂O₄ (colorless) with Δ_rH° = −58 kJ, immersing the tube in an ice bath (0 °C) causes:"
      },
      "options": {
        "vi": [
          "Màu nâu đỏ nhạt dần rõ rệt vì cân bằng chuyển dịch theo chiều thuận (tỏa nhiệt) tạo thêm N₂O₄ không màu",
          "Màu khí chuyển sang xanh lam",
          "Màu nâu đỏ đậm lên rõ rệt vì tạo thêm NO₂",
          "Không có sự thay đổi màu sắc"
        ],
        "en": [
          "Reddish-brown fades markedly as equilibrium shifts forward (exothermic) toward colorless N₂O₄",
          "Gas turns blue",
          "Brown deepens as more NO₂ forms",
          "No color change"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi chuyển ống nghiệm chứa hỗn hợp NO₂/N₂O₄ từ nước đá sang chậu nước nóng (~72 °C), hiện tượng xảy ra là:",
        "en": "Moving the NO₂/N₂O₄ tube from ice water into a hot water bath (~72 °C) causes:"
      },
      "options": {
        "vi": [
          "Khí mất màu hoàn toàn thành trong suốt",
          "Màu nâu đỏ đậm lên rõ rệt do cân bằng chuyển dịch theo chiều nghịch (thu nhiệt) tạo thêm khí NO₂",
          "Ống nghiệm phát nổ ngay lập tức",
          "Xuất hiện kết tủa nâu dưới đáy ống"
        ],
        "en": [
          "Gas becomes completely colorless",
          "Reddish-brown deepens as equilibrium shifts reverse (endothermic) toward NO₂",
          "Tube explodes immediately",
          "Brown precipitate settles"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Theo nguyên lí chuyển dịch cân bằng Le Chatelier, khi tăng nhiệt độ hệ cân bằng sẽ chuyển dịch theo chiều:",
        "en": "By Le Chatelier’s principle, raising temperature shifts an equilibrium in which direction?"
      },
      "options": {
        "vi": [
          "Chiều thu nhiệt (ΔH > 0) để làm giảm tác động tăng nhiệt độ",
          "Không làm chuyển dịch cân bằng",
          "Chiều tăng số mol khí bất kể dấu ΔH",
          "Chiều tỏa nhiệt (ΔH < 0)"
        ],
        "en": [
          "Endothermic direction (ΔH > 0) to counteract the temperature rise",
          "Does not shift equilibrium",
          "Direction of more gas moles regardless of ΔH",
          "Exothermic direction (ΔH < 0)"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vì sao ống nghiệm chứa khí NO₂ phải được hàn/nút thật kín trong suốt thí nghiệm?",
        "en": "Why must the NO₂/N₂O₄ test tube remain tightly sealed throughout the experiment?"
      },
      "options": {
        "vi": [
          "Để tăng áp suất lên 100 atm",
          "Để khí N₂O₄ không hóa rắn",
          "Vì thủy tinh không giữ được màu nâu nếu mở nắp",
          "Vừa giữ hệ kín để lượng chất bảo toàn khi khảo sát cân bằng, vừa ngăn khí NO₂ rất độc thoát ra môi trường"
        ],
        "en": [
          "Raises pressure to 100 atm",
          "Stops N₂O₄ freezing",
          "Color disappears if opened",
          "Maintains a closed equilibrium system and prevents toxic NO₂ gas from escaping"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nếu giữ nguyên nhiệt độ nhưng nén giảm thể tích (tăng áp suất) hỗn hợp khí 2NO₂ ⇌ N₂O₄, cân bằng chuyển dịch theo chiều nào?",
        "en": "At constant temperature, compressing (increasing pressure on) 2NO₂ ⇌ N₂O₄ shifts equilibrium:"
      },
      "options": {
        "vi": [
          "Chiều thuận (từ 2 mol khí sang 1 mol khí, làm màu nâu nhạt bớt sau khi nén)",
          "Không chuyển dịch vì cùng trạng thái khí",
          "Chiều nghịch tạo thêm 2 mol NO₂",
          "Làm phân hủy thành N₂ và O₂"
        ],
        "en": [
          "Forward (2 mol gas → 1 mol gas, lightening color after compression)",
          "No shift because both are gases",
          "Reverse toward 2 mol NO₂",
          "Decomposes into N₂ and O₂"
        ]
      },
      "ans": 0
    }
  ],
  "h11_b1_ch3coona_temp": [
    {
      "q": {
        "vi": "Cân bằng thủy phân ion acetate là CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ (Δ_rH° > 0). Khi ngâm ống dung dịch CH₃COONa có phenolphthalein vào nước nóng, màu hồng sẽ:",
        "en": "For CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ (Δ_rH° > 0), warming aqueous CH₃COONa with phenolphthalein causes the pink color to:"
      },
      "options": {
        "vi": [
          "Không thay đổi so với ống ở 25 °C",
          "Đậm lên rõ rệt vì cân bằng chuyển dịch theo chiều thuận (thu nhiệt) sinh thêm ion OH⁻",
          "Mất màu hoàn toàn ngay lập tức",
          "Chuyển sang màu vàng chanh"
        ],
        "en": [
          "Stay identical to 25 °C",
          "Deepen noticeably as the endothermic forward shift produces more OH⁻",
          "Fade to colorless immediately",
          "Turn lemon yellow"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Khi ngâm ống nghiệm chứa CH₃COONa + phenolphthalein vào chậu nước đá (0 °C), màu hồng biến đổi ra sao?",
        "en": "Placing the CH₃COONa + phenolphthalein tube in an ice bath (0 °C) makes the pink color:"
      },
      "options": {
        "vi": [
          "Chuyển thành màu xanh lam",
          "Đậm lên màu tím sẫm",
          "Nhạt dần so với ống đối chứng ở nhiệt độ phòng vì cân bằng dịch chuyển theo chiều nghịch (tỏa nhiệt) làm giảm [OH⁻]",
          "Tạo kết tủa trắng"
        ],
        "en": [
          "Turn royal blue",
          "Deepen to dark purple",
          "Fade paler than the room-temp control as the reverse shift lowers [OH⁻]",
          "Form a white precipitate"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Mục đích đặt 1 ống nghiệm CH₃COONa + phenolphthalein thứ 3 ở nhiệt độ thường (25 °C) là gì?",
        "en": "Why keep a 3rd CH₃COONa + phenolphthalein tube at room temperature (25 °C)?"
      },
      "options": {
        "vi": [
          "Để đổ chung 3 ống vào nhau ở bước cuối",
          "Để đo nhiệt độ sôi của nước cất",
          "Để trung hòa phenolphthalein dư",
          "Làm ống đối chứng chuẩn màu giúp dễ so sánh sự đậm lên (nước nóng) và nhạt đi (nước đá)"
        ],
        "en": [
          "To mix all three tubes at the end",
          "To check water boiling point",
          "To neutralize phenolphthalein",
          "Serves as a color control to clearly compare darkening (hot bath) vs paling (ice bath)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Dung dịch muối CH₃COONa có môi trường gì và pH như thế nào ở 25 °C?",
        "en": "What is the medium and pH of aqueous CH₃COONa at 25 °C?"
      },
      "options": {
        "vi": [
          "Môi trường base yếu (pH > 7, khoảng 8,5–9) do gốc acid yếu CH₃COO⁻ bị thủy phân sinh OH⁻",
          "Môi trường acid yếu (pH ≈ 5)",
          "Môi trường acid mạnh (pH < 2)",
          "Môi trường trung tính (pH = 7)"
        ],
        "en": [
          "Weakly basic (pH > 7, ~8.5–9) because weak-acid anion CH₃COO⁻ hydrolyzes to produce OH⁻",
          "Weakly acidic (pH ≈ 5)",
          "Strongly acidic (pH < 2)",
          "Neutral (pH = 7)"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Nếu lấy ống đang ngâm nước đá (màu nhạt) chuyển sang ngâm nước nóng, màu sắc sẽ thay đổi thế nào?",
        "en": "Transferring the pale ice-bath tube into the hot-water bath causes:"
      },
      "options": {
        "vi": [
          "Tạo khí CO₂ thoát ra",
          "Màu hồng đậm trở lại, chứng tỏ cân bằng hóa học là quá trình động và thuận nghịch",
          "Màu nhạt giữ nguyên vĩnh viễn",
          "Dung dịch chuyển màu đen"
        ],
        "en": [
          "Evolves CO₂ gas",
          "Deep pink returns, proving chemical equilibrium is dynamic and reversible",
          "Stays pale permanently",
          "Turns black"
        ]
      },
      "ans": 1
    }
  ],
  "h11_b1_ch3coona_conc": [
    {
      "q": {
        "vi": "Xét cân bằng thủy phân: CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ (có phenolphthalein hồng nhạt). Khi thêm tinh thể CH₃COONa rắn vào ống 1, hiện tượng là:",
        "en": "In CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ (pale pink phenolphthalein), adding solid CH₃COONa to tube 1 causes:"
      },
      "options": {
        "vi": [
          "Màu hồng đậm lên do tăng [CH₃COO⁻] làm cân bằng chuyển dịch theo chiều thuận sinh thêm OH⁻",
          "Không thay đổi màu",
          "Tạo kết tủa xanh lam",
          "Màu hồng biến mất hoàn toàn"
        ],
        "en": [
          "Pink deepens because raising [CH₃COO⁻] shifts equilibrium forward to produce more OH⁻",
          "No color change",
          "Blue precipitate forms",
          "Pink disappears completely"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi nhỏ vài giọt dung dịch CH₃COOH vào ống 2 chứa CH₃COONa + phenolphthalein, hiện tượng quan sát được là:",
        "en": "Adding a few drops of CH₃COOH to tube 2 (CH₃COONa + phenolphthalein) causes:"
      },
      "options": {
        "vi": [
          "Màu hồng đậm lên rực rỡ",
          "Sủi bọt khí CO₂ dữ dội",
          "Xuất hiện kết tủa trắng",
          "Màu hồng nhạt dần rồi mất màu vì tăng [CH₃COOH] (và H⁺ trung hòa OH⁻) làm cân bằng chuyển dịch theo chiều nghịch"
        ],
        "en": [
          "Pink intensifies brightly",
          "Vigorous CO₂ bubbles",
          "White precipitate",
          "Pink fades to colorless because increasing [CH₃COOH] (and neutralizing OH⁻) shifts equilibrium reverse"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Theo nguyên lí Le Chatelier, khi TĂNG nồng độ một chất tham gia trong hệ cân bằng, cân bằng sẽ chuyển dịch theo chiều:",
        "en": "By Le Chatelier’s principle, increasing a reactant’s concentration shifts equilibrium:"
      },
      "options": {
        "vi": [
          "Làm giảm nồng độ chất đó (chiều thuận)",
          "Không chuyển dịch vì nhiệt độ không đổi",
          "Làm tăng thêm nồng độ chất đó (chiều nghịch)",
          "Làm thay đổi hằng số cân bằng K_c"
        ],
        "en": [
          "To consume that substance (forward direction)",
          "No shift at constant temperature",
          "To produce even more of it (reverse)",
          "Changes equilibrium constant K_c"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi thay đổi nồng độ các chất trong hệ ở nhiệt độ không đổi, giá trị hằng số cân bằng K_c sẽ:",
        "en": "When concentrations are perturbed at constant temperature, the equilibrium constant K_c:"
      },
      "options": {
        "vi": [
          "Tăng tỉ lệ thuận với nồng độ thêm vào",
          "Không thay đổi (K_c chỉ phụ thuộc vào nhiệt độ và bản chất phản ứng)",
          "Luôn bằng 1",
          "Giảm một nửa"
        ],
        "en": [
          "Increases proportionally",
          "Remains unchanged (K_c depends only on temperature and the reaction)",
          "Always equals 1",
          "Halves"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Nếu thêm dung dịch NaOH vào hệ cân bằng CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ thì cân bằng chuyển dịch theo chiều nào?",
        "en": "Adding NaOH to CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ shifts equilibrium:"
      },
      "options": {
        "vi": [
          "Chiều nghịch (vì tăng nồng độ sản phẩm OH⁻)",
          "Làm phân hủy CH₃COONa thành CH₄",
          "Không dịch chuyển",
          "Chiều thuận tạo thêm nhiều OH⁻ hơn"
        ],
        "en": [
          "Reverse (increased product [OH⁻])",
          "Decomposes acetate to CH₄",
          "No shift",
          "Forward"
        ]
      },
      "ans": 0
    }
  ],
  "h11_b2_natural_ind": [
    {
      "q": {
        "vi": "Khi nhỏ dịch chiết bắp cải tím hoặc hoa đậu biếc (chứa sắc tố anthocyanin) vào lần lượt HCl (acid), nước cất (trung tính) và NaOH (base), dải màu chuẩn là:",
        "en": "Adding red cabbage or butterfly pea extract (anthocyanin) to HCl (acid), water (neutral), and NaOH (base) gives:"
      },
      "options": {
        "vi": [
          "Acid: đỏ / hồng tím; Trung tính: tím / xanh lam; Base: xanh lục → vàng",
          "Acid: xanh lá; Base: đỏ tươi",
          "Acid: đen; Trung tính: trắng; Base: nâu",
          "Cả ba môi trường đều chỉ có màu tím duy nhất"
        ],
        "en": [
          "Acid: red/pink-violet; Neutral: purple/blue; Base: green → yellow",
          "Acid: green; Base: bright red",
          "Black / white / brown",
          "Uniform purple in all three"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Hợp chất hữu cơ tự nhiên chịu trách nhiệm đổi màu theo pH trong hoa đậu biếc và bắp cải tím thuộc nhóm sắc tố:",
        "en": "Which natural pigment family drives pH-dependent color changes in red cabbage and butterfly pea?"
      },
      "options": {
        "vi": [
          "Chlorophyll (diệp lục)",
          "Hemoglobin",
          "β-carotene",
          "Anthocyanin"
        ],
        "en": [
          "Chlorophyll",
          "Hemoglobin",
          "β-carotene",
          "Anthocyanin"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vắt vài giọt nước cốt chanh (chứa citric acid) vào cốc trà hoa đậu biếc màu xanh lam sẽ quan sát thấy:",
        "en": "Squeezing lemon juice (citric acid) into blue butterfly pea tea produces:"
      },
      "options": {
        "vi": [
          "Tạo kết tủa màu xanh lục đậm",
          "Nước trà mất màu hoàn toàn thành trong suốt",
          "Nước trà chuyển nhanh từ xanh lam sang màu tím hồng rực rỡ do pH giảm xuống vùng acid",
          "Sủi bọt khí H₂ mạnh"
        ],
        "en": [
          "Dark green precipitate",
          "Turns completely colorless",
          "Rapid shift from blue to vivid violet-pink as pH drops into the acidic range",
          "Strong H₂ bubbles"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao chỉ thị tự nhiên từ bắp cải tím hữu ích hơn giấy quỳ tím khi phân biệt nhanh độ mạnh của kiềm yếu và kiềm mạnh?",
        "en": "Why is red cabbage extract more informative than litmus for distinguishing weak vs strong bases?"
      },
      "options": {
        "vi": [
          "Nó chỉ đổi màu ở 100 °C",
          "Nó đổi qua nhiều sắc độ rõ rệt (tím → xanh dương → xanh lục → vàng) tương ứng nhiều khoảng pH khác nhau",
          "Nó không cần pha với nước",
          "Nó cho kết quả số chính xác đến 0,01 đơn vị pH"
        ],
        "en": [
          "Only works at 100 °C",
          "It displays multiple distinct color transitions (purple → blue → green → yellow) across pH bands",
          "Needs no water",
          "Gives 0.01-unit numerical pH"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Nhỏ dịch bắp cải tím vào dung dịch xà phòng hoặc baking soda (NaHCO₃, pH ≈ 8,5) sẽ thấy chuyển sang màu:",
        "en": "Red cabbage indicator in aqueous baking soda (NaHCO₃, pH ≈ 8.5) turns:"
      },
      "options": {
        "vi": [
          "Xanh dương – xanh lục (môi trường kiềm nhẹ)",
          "Đỏ gạch có kết tủa",
          "Không màu",
          "Đỏ rực (acid mạnh)"
        ],
        "en": [
          "Blue-green (mildly alkaline)",
          "Brick-red precipitate",
          "Colorless",
          "Bright red (strong acid)"
        ]
      },
      "ans": 0
    }
  ],
  "h11_b2_titration": [
    {
      "q": {
        "vi": "Trong phép chuẩn độ 10,0 mL dung dịch HCl chưa biết nồng độ bằng dung dịch chuẩn NaOH 0,10 M (chỉ thị phenolphthalein), dụng cụ nào đựng dung dịch chuẩn NaOH và dụng cụ nào lấy chính xác 10,0 mL HCl?",
        "en": "In titrating 10.0 mL unknown HCl with standard 0.10 M NaOH (phenolphthalein), which instruments hold NaOH and measure 10.0 mL HCl?"
      },
      "options": {
        "vi": [
          "Cốc 250 mL đựng NaOH; thìa thủy tinh múc HCl",
          "Phễu chiết đựng NaOH; ống đong 100 mL đong HCl",
          "Ống nghiệm nhỏ giọt NaOH; mặt kính đựng HCl",
          "Burette 25 mL đựng NaOH chuẩn; Pipette bầu 10 mL lấy chính xác HCl vào bình tam giác"
        ],
        "en": [
          "250 mL beaker for NaOH; spatula for HCl",
          "Sep funnel for NaOH; 100 mL cylinder for HCl",
          "Test tube for NaOH; watch glass for HCl",
          "25 mL burette holds standard NaOH; 10 mL volumetric pipette transfers HCl to the conical flask"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Dấu hiệu chuẩn xác để khóa burette kết thúc phép chuẩn độ HCl bằng NaOH dùng phenolphthalein là:",
        "en": "What is the exact endpoint signal to close the burette when titrating HCl with NaOH using phenolphthalein?"
      },
      "options": {
        "vi": [
          "Dung dịch trong bình tam giác chuyển từ không màu sang màu hồng RẤT NHẠT bền ít nhất 30 giây khi lắc đều",
          "Burette chảy cạn hết 25 mL NaOH",
          "Xuất hiện kết tủa trắng NaCl trong bình",
          "Dung dịch chuyển sang màu tím đỏ thật đậm"
        ],
        "en": [
          "Conical flask turns from colorless to a FAINT pink persisting at least 30 seconds on swirling",
          "Burette empties completely",
          "White NaCl precipitate",
          "Deep magenta-red color"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi đọc thể tích dung dịch NaOH trong suốt trên burette, vị trí đặt mắt chuẩn là:",
        "en": "How do you read a transparent NaOH meniscus on a burette?"
      },
      "options": {
        "vi": [
          "Đọc ước lượng từ xa không cần ngang mắt",
          "Đặt mắt ngang bằng với ĐÁY mặt khum lõm (meniscus) của chất lỏng",
          "Nhìn từ trên xuống đọc mép trên mặt khum",
          "Nhìn từ dưới lên cho số đọc lớn hơn"
        ],
        "en": [
          "Estimate from a distance",
          "Eye level aligned with the BOTTOM of the concave meniscus",
          "Look from above at the upper edge",
          "Look upward from below"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Nếu chuẩn độ 10,0 mL HCl hết trung bình 12,5 mL dung dịch NaOH 0,10 M (3 lần lặp), nồng độ mol của HCl là:",
        "en": "If 10.0 mL HCl requires an average of 12.5 mL of 0.10 M NaOH across 3 trials, what is [HCl]?"
      },
      "options": {
        "vi": [
          "0,250 M",
          "0,080 M",
          "0,125 M (vì C_a · V_a = C_b · V_b)",
          "1,250 M"
        ],
        "en": [
          "0.250 M",
          "0.080 M",
          "0.125 M (from C_a · V_a = C_b · V_b)",
          "1.250 M"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Tại sao cần thực hiện chuẩn độ ít nhất 3 lần lặp và lấy giá trị thể tích trung bình?",
        "en": "Why perform at least 3 titration trials and average the volumes?"
      },
      "options": {
        "vi": [
          "Để tiêu thụ hết hóa chất trong kho",
          "Để đổi màu chỉ thị từ hồng sang xanh",
          "Vì lần đầu luôn không phản ứng",
          "Giảm sai số ngẫu nhiên và phát hiện lần chuẩn độ quá điểm tương đương (hồng đậm)"
        ],
        "en": [
          "Uses up leftover reagents",
          "Turns indicator blue",
          "First trial never reacts",
          "Minimizes random error and detects overshot trials (deep pink)"
        ]
      },
      "ans": 3
    }
  ],
  "h11_b5_nh4_test": [
    {
      "q": {
        "vi": "Để nhận biết ion ammonium (NH₄⁺) trong mẫu phân đạm (như NH₄Cl hoặc (NH₄)₂SO₄), ta nhỏ dung dịch kiềm NaOH rồi đun nhẹ và đưa mẩu giấy quỳ tím ẨM lên miệng ống nghiệm. Hiện tượng là:",
        "en": "Testing NH₄⁺ fertilizer with NaOH + gentle heat and moist purple litmus at the tube mouth shows:"
      },
      "options": {
        "vi": [
          "Xuất hiện kết tủa trắng dày đặc trong ống",
          "Khí không mùi làm đục nước vôi trong",
          "Giấy quỳ tím ẩm chuyển sang màu đỏ tươi",
          "Có khí mùi khai (NH₃) bay lên làm mẩu giấy quỳ tím ẩm chuyển sang màu XANH"
        ],
        "en": [
          "Thick white precipitate forms",
          "Odorless gas clouds limewater",
          "Moist litmus turns bright red",
          "Pungent NH₃ gas rises and turns the moist purple litmus paper BLUE"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phương trình ion rút gọn của phản ứng nhận biết ion NH₄⁺ bằng dung dịch kiềm đun nóng là:",
        "en": "What is the net ionic equation for detecting NH₄⁺ with warm alkali?"
      },
      "options": {
        "vi": [
          "NH₄⁺ + OH⁻ —(t°)→ NH₃↑ + H₂O",
          "2NH₄⁺ + 2OH⁻ → N₂↑ + 5H₂↑",
          "NH₄⁺ + Cl⁻ → NH₄Cl↓",
          "NH₄⁺ + H⁺ → NH₅²⁺"
        ],
        "en": [
          "NH₄⁺ + OH⁻ —(heat)→ NH₃↑ + H₂O",
          "2NH₄⁺ + 2OH⁻ → N₂↑ + 5H₂↑",
          "NH₄⁺ + Cl⁻ → NH₄Cl↓",
          "NH₄⁺ + H⁺ → NH₅²⁺"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vì sao mẩu giấy quỳ tím đặt ở miệng ống nghiệm PHẢI được làm ẨM bằng nước cất trước?",
        "en": "Why must the purple litmus strip at the tube mouth be MOISTENED with water first?"
      },
      "options": {
        "vi": [
          "Để giấy dính chặt vào miệng ống không rơi",
          "Để hạ nhiệt độ khí NH₃ xuống 0 °C",
          "Khí NH₃ khô không phân li ra OH⁻; cần lớp nước ẩm tạo cân bằng NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ mới làm quỳ hóa xanh",
          "Vì nước cất tự làm quỳ tím hóa xanh"
        ],
        "en": [
          "Helps paper stick to glass",
          "Cools NH₃ to 0 °C",
          "Dry NH₃ lacks free OH⁻; moisture allows NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ to turn litmus blue",
          "Water alone turns litmus blue"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Từ phản ứng này, rút ra lưu ý thực tiễn gì khi bón phân đạm ammonium (NH₄Cl, NH₄NO₃, (NH₄)₂SO₄) cho cây trồng?",
        "en": "What agricultural lesson follows from the NH₄⁺ + OH⁻ reaction when applying ammonium fertilizers?"
      },
      "options": {
        "vi": [
          "Không trộn chung phân đạm ammonium với vôi bột (CaO/Ca(OH)₂) vì sẽ tạo khí NH₃ bay mất đạm",
          "Nên trộn nhiều vôi sống với phân đạm trước khi bón",
          "Chỉ bón phân đạm khi trời đang nắng gắt 45 °C",
          "Phân đạm ammonium không tan trong nước"
        ],
        "en": [
          "Never mix ammonium fertilizers with lime (CaO/Ca(OH)₂) because nitrogen escapes as NH₃ gas",
          "Always pre-mix lime with ammonium fertilizer",
          "Apply only in extreme heat",
          "Ammonium salts are insoluble"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Thao tác an toàn khi kiểm tra mùi khí NH₃ trong phòng thí nghiệm là:",
        "en": "How should you safely check the odor of NH₃ gas in the laboratory?"
      },
      "options": {
        "vi": [
          "Đun sôi thật mạnh cho khí tràn khắp phòng",
          "Nút kín hoàn toàn ống nghiệm trong khi đun",
          "Đưa miệng ống nghiệm áp thẳng vào mũi hít sâu",
          "Dùng bàn tay phẩy nhẹ luồng khí phía trên miệng ống về phía mũi từ xa, không ghé sát mũi hít trực tiếp"
        ],
        "en": [
          "Boil vigorously to fill the room",
          "Seal tightly while heating",
          "Inhale deeply right over the tube",
          "Gently waft vapor toward your nose from a distance; never inhale directly at the mouth"
        ]
      },
      "ans": 3
    }
  ],
  "h11_b7_s_fe": [
    {
      "q": {
        "vi": "Trong phản ứng Fe + S —(t°)→ FeS, vai trò oxi hóa – khử của lưu huỳnh (S) là:",
        "en": "In Fe + S —(heat)→ FeS, what redox role does sulfur (S) play?"
      },
      "options": {
        "vi": [
          "Chất khử (số oxi hóa tăng từ 0 lên +4)",
          "Không thay đổi số oxi hóa",
          "Chất oxi hóa (số oxi hóa giảm từ 0 xuống −2 trong FeS)",
          "Vừa là chất oxi hóa vừa là chất khử"
        ],
        "en": [
          "Reducing agent (0 to +4)",
          "No change in oxidation state",
          "Oxidizing agent (oxidation state decreases from 0 to −2 in FeS)",
          "Both oxidizer and reducer"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao chỉ cần đun nóng một đầu hỗn hợp bột Fe và S đến khi bắt đầu đỏ rực rồi nhấc đèn cồn ra, phản ứng vẫn tự tiếp diễn lan khắp ống?",
        "en": "Why does Fe + S continue glowing across the whole mixture even after removing the spirit lamp once ignited?"
      },
      "options": {
        "vi": [
          "Vì khí O₂ bên ngoài duy trì cháy",
          "Vì thủy tinh tự sinh nhiệt",
          "Vì phản ứng Fe + S → FeS tỏa nhiệt rất mạnh (Δ_rH° ≈ −100 kJ/mol), nhiệt tỏa ra đủ kích hoạt phần hỗn hợp kế tiếp",
          "Vì nam châm truyền năng lượng vào ống"
        ],
        "en": [
          "External O₂ sustains it",
          "Glass generates heat",
          "Fe + S → FeS is strongly exothermic (Δ_rH° ≈ −100 kJ/mol), self-sustaining propagation",
          "Magnet supplies energy"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Cách kiểm tra nhanh nhất sự khác biệt giữa hỗn hợp Fe + S ban đầu và sản phẩm FeS sau khi đun là:",
        "en": "What is the quickest test distinguishing the starting Fe + S mixture from the cooled FeS product?"
      },
      "options": {
        "vi": [
          "Hòa tan vào nước cất: cả hai đều tan hết",
          "Chiếu đèn UV 365 nm",
          "Đo pH bằng bút đo pH",
          "Đưa thanh nam châm lại gần: hỗn hợp đầu có Fe bị hút mạnh, sản phẩm FeS không bị nam châm hút"
        ],
        "en": [
          "Dissolve in water",
          "Shine 365 nm UV light",
          "Measure pH",
          "Bring a magnet near: initial Fe is strongly attracted, whereas FeS product is non-magnetic"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nhỏ dung dịch HCl loãng vào sản phẩm FeS tạo ra khí có đặc điểm gì?",
        "en": "Adding dilute HCl to FeS generates a gas with what characteristic?"
      },
      "options": {
        "vi": [
          "Khí H₂S không màu có mùi trứng thối đặc trưng (rất độc)",
          "Khí SO₂ mùi hắc làm đục nước vôi",
          "Khí Cl₂ màu vàng lục",
          "Khí H₂ hoàn toàn không mùi"
        ],
        "en": [
          "Colorless H₂S gas with a distinct rotten-egg odor (toxic)",
          "Pungent SO₂",
          "Yellow-green Cl₂",
          "Odorless H₂"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Tỉ lệ khối lượng Fe : S hợp thức đúng theo phương trình Fe + S → FeS (Fe = 56, S = 32) là:",
        "en": "What is the stoichiometric mass ratio Fe : S for Fe + S → FeS (Fe = 56, S = 32)?"
      },
      "options": {
        "vi": [
          "1 : 1",
          "2 : 3",
          "7 : 4",
          "4 : 7"
        ],
        "en": [
          "1 : 1",
          "2 : 3",
          "7 : 4",
          "4 : 7"
        ]
      },
      "ans": 2
    }
  ],
  "h11_b7_s_o2": [
    {
      "q": {
        "vi": "Khi đốt bột lưu huỳnh (S) trên muỗng sắt ngoài không khí rồi đưa vào bình chứa khí O₂ tinh khiết, màu ngọn lửa quan sát được là:",
        "en": "Burning sulfur (S) on a deflagrating spoon in air then lowering it into pure O₂ produces:"
      },
      "options": {
        "vi": [
          "Bắn chùm tia lửa màu vàng cam như pháo hoa",
          "Ngoài không khí cháy ngọn lửa xanh nhạt; trong O₂ bùng cháy sáng rực với ngọn lửa màu XANH TÍM đặc trưng",
          "Lưu huỳnh tắt ngay trong O₂",
          "Ngọn lửa màu đỏ son rực rỡ"
        ],
        "en": [
          "Orange-gold firework sparks",
          "Pale blue flame in air; intensifies into a vivid BLUE-VIOLET flame in pure O₂",
          "Extinguishes in O₂",
          "Crimson red flame"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Trong phản ứng S + O₂ —(t°)→ SO₂, lưu huỳnh thể hiện tính chất nào?",
        "en": "In S + O₂ —(heat)→ SO₂, sulfur demonstrates which redox property?"
      },
      "options": {
        "vi": [
          "Tính khử (số oxi hóa của S tăng từ 0 lên +4)",
          "Tính oxi hóa (số oxi hóa giảm từ 0 xuống −2)",
          "Tính lưỡng tính",
          "Tính base mạnh"
        ],
        "en": [
          "Reducing property (S oxidation number increases from 0 to +4)",
          "Oxidizing property (0 to −2)",
          "Amphoteric character",
          "Strong basicity"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Nếu đặt sẵn một ít nước có pha giấy/dung dịch quỳ tím ở đáy bình O₂ rồi lắc nhẹ sau khi đốt S, màu quỳ sẽ biến đổi thế nào?",
        "en": "If purple litmus water sits at the bottom of the O₂ jar and is swirled after burning S, it turns:"
      },
      "options": {
        "vi": [
          "Không đổi màu vì SO₂ là oxide trung tính",
          "Xuất hiện kết tủa màu vàng đậm",
          "Chuyển sang màu xanh lam đậm",
          "Chuyển sang màu đỏ nhạt vì khí SO₂ tan trong nước tạo dung dịch acid yếu H₂SO₃"
        ],
        "en": [
          "No change (neutral oxide)",
          "Deep yellow precipitate",
          "Deep blue",
          "Pale red because SO₂ dissolves in water forming weak sulfurous acid H₂SO₃"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "SO₂ là khí độc gây kích ứng đường hô hấp và mưa acid. Sau thí nghiệm đốt S trong O₂, cách xử lí khí dư an toàn nhất là:",
        "en": "SO₂ is toxic and causes acid rain. How should leftover SO₂ in the jar be safely neutralized?"
      },
      "options": {
        "vi": [
          "Đổ thêm dung dịch HCl đặc vào bình",
          "Thổi mạnh vào miệng bình",
          "Đậy kín nắp bình và thêm dung dịch kiềm (NaOH hoặc nước vôi trong Ca(OH)₂) lắc đều để hấp thụ SO₂",
          "Mở tung nắp bình giữa lớp cho khí bay hết"
        ],
        "en": [
          "Add conc. HCl",
          "Blow into the jar",
          "Keep covered and swirl with alkaline solution (NaOH or Ca(OH)₂) to absorb SO₂",
          "Leave uncovered in the classroom"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao lưu huỳnh cháy trong bình khí O₂ sáng và mãnh liệt hơn nhiều so với ngoài không khí?",
        "en": "Why does sulfur burn far more intensely in pure O₂ than in ambient air?"
      },
      "options": {
        "vi": [
          "Trong không khí không chứa khí O₂",
          "Muỗng sắt chỉ xúc tác khi có bình thủy tinh",
          "Nồng độ O₂ trong bình (~100%) cao gấp khoảng 5 lần trong không khí (~21%), làm tốc độ phản ứng tăng mạnh",
          "Nhiệt độ bình O₂ cao hơn 500 °C"
        ],
        "en": [
          "Air contains no O₂",
          "Glass catalyzes combustion",
          "Pure O₂ concentration (~100%) is ~5× higher than in air (~21%), greatly accelerating combustion",
          "O₂ jar starts at 500 °C"
        ]
      },
      "ans": 2
    }
  ],
  "h11_b8_cu_h2so4conc": [
    {
      "q": {
        "vi": "Khi đun nóng mảnh đồng (Cu) với dung dịch H₂SO₄ đặc 98%, hai hiện tượng đặc trưng nhất quan sát được là:",
        "en": "Heating copper (Cu) with conc. 98% H₂SO₄ produces which two signature phenomena?"
      },
      "options": {
        "vi": [
          "Sủi bọt khí H₂ không mùi và dung dịch không màu",
          "Xuất hiện kết tủa trắng dày đặc không có khí",
          "Đồng không phản ứng với H₂SO₄ đặc ngay cả khi đun nóng",
          "Sủi bọt khí không màu mùi hắc (SO₂↑) và dung dịch chuyển sang màu XANH LAM (CuSO₄)"
        ],
        "en": [
          "Odorless H₂ and colorless liquid",
          "White precipitate without gas",
          "No reaction even on heating",
          "Colorless pungent gas bubbles (SO₂↑) and a BLUE solution (CuSO₄)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng giữa Cu và H₂SO₄ đặc, nóng là:",
        "en": "What is the balanced equation between Cu and hot conc. H₂SO₄?"
      },
      "options": {
        "vi": [
          "Cu + 2H₂SO₄ (đặc) —(t°)→ CuSO₄ + SO₂↑ + 2H₂O",
          "2Cu + 2H₂SO₄ → Cu₂SO₄ + SO₂ + 2H₂O",
          "Cu + H₂SO₄ (đặc) → CuO + SO₂ + H₂O",
          "Cu + H₂SO₄ (đặc) —(t°)→ CuSO₄ + H₂↑"
        ],
        "en": [
          "Cu + 2H₂SO₄ (conc.) —(heat)→ CuSO₄ + SO₂↑ + 2H₂O",
          "2Cu + 2H₂SO₄ → Cu₂SO₄ + SO₂ + 2H₂O",
          "Cu + H₂SO₄ (conc.) → CuO + SO₂ + H₂O",
          "Cu + H₂SO₄ (conc.) —(heat)→ CuSO₄ + H₂↑"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vai trò của nút bông tẩm dung dịch NaOH đặt lỏng ở miệng ống nghiệm trong thí nghiệm Cu + H₂SO₄ đặc là:",
        "en": "Why place a loose NaOH-soaked cotton plug at the tube mouth during Cu + conc. H₂SO₄?"
      },
      "options": {
        "vi": [
          "Ngăn không cho Cu bay hơi",
          "Hấp thụ khí độc SO₂ thoát ra (SO₂ + 2NaOH → Na₂SO₃ + H₂O) bảo vệ đường hô hấp",
          "Làm dung dịch chuyển màu xanh nhanh hơn",
          "Cung cấp thêm O₂ cho phản ứng"
        ],
        "en": [
          "Prevents Cu vaporization",
          "Absorbs toxic SO₂ gas (SO₂ + 2NaOH → Na₂SO₃ + H₂O) to protect airways",
          "Speeds up blue coloration",
          "Supplies extra O₂"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Trong phương trình Cu + 2H₂SO₄ (đặc) → CuSO₄ + SO₂ + 2H₂O, tỉ lệ giữa số phân tử H₂SO₄ đóng vai trò chất oxi hóa và tổng số phân tử H₂SO₄ tham gia phản ứng là:",
        "en": "In Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O, what fraction of H₂SO₄ molecules act as the oxidizing agent?"
      },
      "options": {
        "vi": [
          "1 : 2 (một nửa tạo SO₂ là chất oxi hóa, một nửa tạo muối CuSO₄ là môi trường acid)",
          "1 : 4",
          "2 : 2 (tất cả đều là chất oxi hóa)",
          "0 : 2"
        ],
        "en": [
          "1 : 2 (half reduces to SO₂ as oxidizer; half forms CuSO₄ as acid medium)",
          "1 : 4",
          "2 : 2",
          "0 : 2"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Để kiểm chứng khí thoát ra là SO₂, ta có thể dẫn khí đi qua dung dịch cánh hoa hồng ẩm hoặc dung dịch Br₂/KMnO₄ sẽ thấy:",
        "en": "Testing the evolved gas with Br₂/KMnO₄ solution or moist rose petals confirms SO₂ by:"
      },
      "options": {
        "vi": [
          "Làm bùng cháy que đóm còn tàn đỏ",
          "Tạo lớp gương bạc trên thành ống",
          "Không có hiện tượng gì",
          "Làm mất màu dung dịch Br₂/KMnO₄ (tính khử của SO₂) và làm phai màu cánh hoa hồng"
        ],
        "en": [
          "Re-igniting a glowing splint",
          "Forming a silver mirror",
          "No reaction",
          "Decolorizing Br₂/KMnO₄ (reducing power of SO₂) and bleaching rose petals"
        ]
      },
      "ans": 3
    }
  ],
  "h11_b8_sugar_h2so4": [
    {
      "q": {
        "vi": "Khi rót H₂SO₄ đặc 98% vào cốc chứa đường mía (saccharose C₁₂H₂₂O₁₁) đặt trên khay hứng, chuỗi hiện tượng đặc trưng là:",
        "en": "Pouring conc. 98% H₂SO₄ onto cane sugar (sucrose) in a beaker on a tray produces:"
      },
      "options": {
        "vi": [
          "Tạo kết tủa đỏ gạch Cu₂O",
          "Chỉ đổi sang màu xanh lam không có khí",
          "Đường chuyển vàng → nâu → hóa than đen xốp, tỏa nhiệt mạnh rồi cột than đen phồng dâng cao tràn miệng cốc kèm hơi trắng/SO₂",
          "Đường tan thành dung dịch trong suốt và lạnh đi"
        ],
        "en": [
          "Brick-red Cu₂O forms",
          "Turns blue with no gas",
          "Sugar turns yellow → brown → black porous carbon exothermically, swelling into a rising black column with steam/SO₂",
          "Dissolves clear and cools"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Quá trình đầu tiên (C₁₂H₂₂O₁₁ —(H₂SO₄ đặc)→ 12C + 11H₂O) thể hiện tính chất đặc trưng nào của H₂SO₄ đặc?",
        "en": "The initial step (C₁₂H₂₂O₁₁ → 12C + 11H₂O) illustrates which characteristic of conc. H₂SO₄?"
      },
      "options": {
        "vi": [
          "Tính base mạnh",
          "Tính bay hơi dễ dàng",
          "Tính khử mạnh",
          "Tính háo nước cực mạnh (tách các nguyên tử H và O theo tỉ lệ H₂O ra khỏi hợp chất carbohydrate)"
        ],
        "en": [
          "Strong basicity",
          "High volatility",
          "Strong reducing power",
          "Extreme dehydrating power (stripping H and O in 2:1 water ratio from carbohydrates)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vì sao khối than đen tạo thành lại xốp và phồng dâng cao lên khỏi miệng cốc (\"rắn than\")?",
        "en": "Why does the black carbon mass swell dramatically upward like a porous black snake?"
      },
      "options": {
        "vi": [
          "Một phần than C tiếp tục bị H₂SO₄ đặc oxi hóa ở nhiệt độ cao sinh ra lượng lớn khí CO₂, SO₂ và hơi H₂O đẩy khối than xốp dâng cao",
          "Do đường nở ra vì hút không khí bên ngoài",
          "Do cốc thủy tinh co bóp đẩy lên",
          "Do sinh ra khí H₂ nhẹ hơn không khí"
        ],
        "en": [
          "Hot carbon reacts further with conc. H₂SO₄ generating abundant CO₂, SO₂, and steam that foam the carbon upward",
          "Sugar absorbs ambient air",
          "Glass beaker shrinks",
          "H₂ gas lifts it"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình phản ứng oxi hóa một phần carbon bởi H₂SO₄ đặc nóng làm phồng cột than là:",
        "en": "Which redox equation generates the gases foaming the carbon column?"
      },
      "options": {
        "vi": [
          "C + H₂SO₄ → CS + H₂O₂",
          "C + H₂SO₄ → CO + H₂S + O₂",
          "C + 2H₂SO₄ (đặc) —(t°)→ CO₂↑ + 2SO₂↑ + 2H₂O",
          "2C + H₂SO₄ → C₂H₂ + SO₄"
        ],
        "en": [
          "C + H₂SO₄ → CS + H₂O₂",
          "C + H₂SO₄ → CO + H₂S + O₂",
          "C + 2H₂SO₄ (conc.) —(heat)→ CO₂↑ + 2SO₂↑ + 2H₂O",
          "2C + H₂SO₄ → C₂H₂ + SO₄"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Tại sao cần đặt cốc thí nghiệm đường + H₂SO₄ đặc trên khay hứng (hoặc trong tủ hút) và tuyệt đối không chạm tay vào khối than?",
        "en": "Why place the sucrose + conc. H₂SO₄ beaker on a spill tray (in a fume hood) and never touch the carbon column?"
      },
      "options": {
        "vi": [
          "Cột than dễ nổ khi gặp ánh sáng",
          "Để giữ cốc không bị đổ do nam châm",
          "Cột than rất nóng, tràn ra ngoài mang theo H₂SO₄ đặc gây bỏng nặng và khí SO₂ mùi hắc rất độc",
          "Khối than có tính phóng xạ"
        ],
        "en": [
          "Explodes in light",
          "Magnetic stabilization",
          "The hot overflowing foam contains residual conc. H₂SO₄ (severe burns) and emits toxic SO₂",
          "The carbon is radioactive"
        ]
      },
      "ans": 2
    }
  ],
  "h11_b8_so4_test": [
    {
      "q": {
        "vi": "Thuốc thử đặc trưng nhất dùng để nhận biết ion sulfate (SO₄²⁻) trong dung dịch H₂SO₄ hoặc muối Na₂SO₄ là:",
        "en": "What is the signature reagent for detecting sulfate ion (SO₄²⁻) in aqueous solution?"
      },
      "options": {
        "vi": [
          "Dung dịch AgNO₃",
          "Nước vôi trong Ca(OH)₂",
          "Dung dịch muối chứa ion Ba²⁺ (như BaCl₂ hoặc Ba(NO₃)₂) trong môi trường acid loãng (HCl/HNO₃)",
          "Dung dịch NaOH đặc"
        ],
        "en": [
          "AgNO₃ solution",
          "Limewater Ca(OH)₂",
          "Aqueous Ba²⁺ salt (BaCl₂ or Ba(NO₃)₂) in dilute acid medium (HCl/HNO₃)",
          "Conc. NaOH"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Hiện tượng khẳng định có mặt ion SO₄²⁻ khi nhỏ BaCl₂ (đã acid hóa bằng HCl) vào mẫu thử là:",
        "en": "What observation confirms SO₄²⁻ when adding BaCl₂ (acidified with HCl)?"
      },
      "options": {
        "vi": [
          "Dung dịch chuyển màu xanh lam",
          "Xuất hiện kết tủa vàng đậm",
          "Kết tủa trắng nhưng tan hết kèm sủi bọt khí khi thêm HCl",
          "Xuất hiện kết tủa trắng mịn BaSO₄↓ KHÔNG tan trong acid mạnh dư"
        ],
        "en": [
          "Blue solution",
          "Deep yellow precipitate",
          "White precipitate that dissolves with fizzing in HCl",
          "Fine white BaSO₄↓ precipitate INSOLUBLE in excess strong acid"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vì sao kết tủa trắng tạo bởi BaCl₂ với dung dịch Na₂CO₃ (BaCO₃↓) khác với kết tủa tạo bởi Na₂SO₄ (BaSO₄↓) khi nhỏ thêm HCl loãng?",
        "en": "How does white BaCO₃↓ (from Na₂CO₃ + BaCl₂) differ from BaSO₄↓ when dilute HCl is added?"
      },
      "options": {
        "vi": [
          "BaCO₃ tan hết và sủi bọt khí CO₂; còn BaSO₄ hoàn toàn không tan trong HCl",
          "Cả hai đều tan hoàn toàn trong HCl",
          "BaSO₄ tan nhanh hơn BaCO₃",
          "Cả hai đều không tan trong HCl"
        ],
        "en": [
          "BaCO₃ dissolves completely with CO₂ fizzing, whereas BaSO₄ remains completely insoluble in HCl",
          "Both dissolve in HCl",
          "BaSO₄ dissolves faster",
          "Neither dissolves in HCl"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình ion rút gọn của phản ứng nhận biết ion SO₄²⁻ bằng dung dịch BaCl₂ là:",
        "en": "What is the net ionic equation for detecting SO₄²⁻ with BaCl₂?"
      },
      "options": {
        "vi": [
          "Ba⁺ + SO₄⁻ → BaSO₄↓",
          "Ba²⁺ + SO₄²⁻ → BaSO₄↓",
          "BaCl₂ + SO₄²⁻ → BaSO₄↓ + Cl₂↑",
          "2Ba²⁺ + SO₄²⁻ → Ba₂SO₄↓"
        ],
        "en": [
          "Ba⁺ + SO₄⁻ → BaSO₄↓",
          "Ba²⁺ + SO₄²⁻ → BaSO₄↓",
          "BaCl₂ + SO₄²⁻ → BaSO₄↓ + Cl₂↑",
          "2Ba²⁺ + SO₄²⁻ → Ba₂SO₄↓"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Tại sao không dùng dung dịch BaCl₂ để phân biệt trực tiếp H₂SO₄ loãng với Na₂SO₄?",
        "en": "Why can BaCl₂ alone NOT distinguish dilute H₂SO₄ from aqueous Na₂SO₄?"
      },
      "options": {
        "vi": [
          "Vì BaCl₂ không phản ứng với Na₂SO₄",
          "Vì H₂SO₄ hòa tan BaSO₄",
          "Vì cả hai dung dịch đều chứa ion SO₄²⁻ nên đều tạo kết tủa trắng BaSO₄↓ giống hệt nhau (cần thêm quỳ tím hoặc kim loại Zn/Na₂CO₃)",
          "Vì BaCl₂ không phản ứng với H₂SO₄"
        ],
        "en": [
          "BaCl₂ ignores Na₂SO₄",
          "H₂SO₄ dissolves BaSO₄",
          "Both contain SO₄²⁻ and give identical white BaSO₄↓ (need litmus or carbonate/Zn to identify H⁺)",
          "BaCl₂ ignores H₂SO₄"
        ]
      },
      "ans": 2
    }
  ],
  "h11_b11_distillation": [
    {
      "q": {
        "vi": "Trong sơ đồ chưng cất thường tách ethanol (t_s = 78,3 °C) khỏi nước (t_s = 100 °C) theo Hình 11.2 SGK Hóa 11 KNTT, loại ống sinh hàn chuẩn và chiều nước làm lạnh là:",
        "en": "In simple distillation of ethanol (78.3 °C) from water (100 °C) per KNTT Fig. 11.2, what condenser type and cooling-water direction are standard?"
      },
      "options": {
        "vi": [
          "Ống sinh hàn xoắn Graham đặt ngang; nước vào cổng cao ra cổng thấp",
          "Đặt ống sinh hàn chúc ngược lên trời",
          "Không cần nước làm lạnh khi chưng cất ethanol",
          "Ống sinh hàn thẳng Liebig đặt nghiêng; nước lạnh đi ngược chiều (vào cổng THẤP, ra cổng CAO)"
        ],
        "en": [
          "Horizontal spiral condenser; water enters top",
          "Vertical reflux only",
          "No cooling water needed",
          "Tilted straight Liebig condenser; counter-current water entering LOW port and exiting HIGH port"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vị trí chuẩn xác của bầu nhiệt kế lắp trên cổ bình cầu chưng cất là ở đâu?",
        "en": "Where must the thermometer bulb be positioned in a distillation flask?"
      },
      "options": {
        "vi": [
          "Đặt đúng ngang tầm cửa nhánh bình cầu để đo chính xác nhiệt độ hơi đi sang ống sinh hàn",
          "Đặt nhô cao hẳn ra khỏi miệng nút cao su",
          "Đặt bên trong bình tam giác hứng dịch cất",
          "Nhúng ngập sát đáy bình cầu chạm vào đá bọt"
        ],
        "en": [
          "Level with the side-arm opening to accurately measure vapor temperature entering the condenser",
          "High above the rubber stopper",
          "Inside the receiving conical flask",
          "Submerged at the bottom touching boiling chips"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vai trò của vài viên đá bọt (bọt xốp trơ) cho vào bình cầu chứa 60 mL hỗn hợp ethanol – nước trước khi đun là:",
        "en": "Why add porous boiling chips to the 60 mL ethanol–water distillation flask before heating?"
      },
      "options": {
        "vi": [
          "Tạo màu xanh cho dịch cất dễ quan sát",
          "Tạo tâm sinh bọt nhỏ đều đặn giúp điều hòa sôi, tránh hiện tượng sôi giật cục (bumping)",
          "Làm tăng nhiệt độ sôi của ethanol lên 100 °C",
          "Hấp thụ hoàn toàn nước giữ lại trong bình"
        ],
        "en": [
          "Tint the distillate blue",
          "Provide nucleation sites for smooth boiling and prevent violent bumping",
          "Raise ethanol boiling point to 100 °C",
          "Absorb all water"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Vì sao nước làm lạnh trong ống sinh hàn Liebig phải đi vào từ đầu THẤP và thoát ra ở đầu CAO?",
        "en": "Why must cooling water enter the LOWER barb and exit the UPPER barb of a Liebig condenser?"
      },
      "options": {
        "vi": [
          "Vì áp suất nước không thể chảy từ trên xuống",
          "Để đẩy hơi ethanol quay ngược lại bình cầu",
          "Để nước luôn ngập đầy toàn bộ áo sinh hàn và trao đổi nhiệt ngược chiều hiệu quả tối đa với luồng hơi nóng đi xuống",
          "Để tiết kiệm chiều dài dây silicone"
        ],
        "en": [
          "Water cannot flow downhill",
          "Pushes vapor back into the flask",
          "Keeps the jacket completely filled with water and maximizes counter-current heat exchange",
          "Shortens tubing"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Tại sao bình tam giác hứng dịch cất ở đầu ra ống sinh hàn KHÔNG được nút kín miệng?",
        "en": "Why must the receiving Erlenmeyer flask remain OPEN to the atmosphere (not tightly stoppered)?"
      },
      "options": {
        "vi": [
          "Để không khí bên ngoài hòa tan làm tăng độ cồn",
          "Để có thể khuấy liên tục bằng đũa thủy tinh",
          "Để hơi nước bay vào bình hứng nhiều hơn",
          "Tránh tích tụ áp suất hơi trong hệ kín gây bung khớp thủy tinh hoặc nổ vỡ bình cầu nóng"
        ],
        "en": [
          "Dissolves air to raise proof",
          "Allows constant glass-rod stirring",
          "Draws in ambient steam",
          "Prevents dangerous pressure buildup inside a closed heated apparatus"
        ]
      },
      "ans": 3
    }
  ],
  "h11_b11_extraction": [
    {
      "q": {
        "vi": "Trong thí nghiệm chiết β-carotene từ dịch cà rốt (pha nước) bằng dung môi hữu cơ hexane (C₆H₁₄) trong phễu chiết 100 mL, lớp chất lỏng nào nổi ở TRÊN?",
        "en": "Extracting β-carotene from aqueous carrot juice with hexane in a 100 mL separatory funnel, which layer floats ON TOP?"
      },
      "options": {
        "vi": [
          "Hai chất lỏng hòa tan hoàn toàn tạo 1 lớp duy nhất",
          "Lớp hexane nặng hơn nên chìm xuống đáy phễu",
          "Lớp hexane chứa β-carotene màu vàng cam rực rỡ ở TRÊN (vì D_hexane ≈ 0,66 g/mL < D_nước ≈ 1,00 g/mL)",
          "Lớp nước nổi ở trên vì nước chứa nhiều oxygen hơn"
        ],
        "en": [
          "Completely miscible single phase",
          "Hexane sinks to the bottom",
          "Vibrant orange-amber hexane + β-carotene layer ON TOP (D_hexane ≈ 0.66 < D_water ≈ 1.00 g/mL)",
          "Water floats on top"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Nguyên tắc hóa học giúp phương pháp chiết lỏng – lỏng tách được β-carotene sang lớp hexane là:",
        "en": "What chemical principle enables liquid–liquid extraction of β-carotene into hexane?"
      },
      "options": {
        "vi": [
          "Nhiệt độ sôi của β-carotene thấp hơn 30 °C",
          "Nước đẩy β-carotene lên nhờ từ trường",
          "Hexane phản ứng hóa học biến đổi β-carotene thành muối tan",
          "Hexane không trộn lẫn với nước và β-carotene (phân tử không phân cực) tan tốt hơn rất nhiều trong hexane so với trong nước"
        ],
        "en": [
          "β-carotene boils below 30 °C",
          "Magnetic buoyancy",
          "Hexane chemically converts β-carotene to a salt",
          "Hexane is immiscible with water and nonpolar β-carotene is far more soluble in hexane than in water"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Khi lắc phễu chiết chứa dung môi hữu cơ dễ bay hơi (hexane), thao tác an toàn BẮT BUỘC sau mỗi vài nhịp lắc là:",
        "en": "When shaking a separatory funnel containing volatile hexane, what safety step is MANDATORY every few shakes?"
      },
      "options": {
        "vi": [
          "Dốc ngược phễu (giữ chặt nút nhám), hướng vòi ra phía không có người và mở nhẹ khóa Teflon xả áp suất hơi",
          "Cứ lắc thật mạnh liên tục 5 phút không cần mở khóa",
          "Mở nắp nút nhám phía trên khi phễu đang chúc ngược",
          "Đun nóng phễu chiết trực tiếp trên đèn cồn"
        ],
        "en": [
          "Invert while holding the stopper, point the stem away, and briefly open the stopcock to vent vapor pressure",
          "Shake vigorously for 5 minutes nonstop",
          "Pull the stopper while inverted",
          "Heat over a spirit lamp"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Trước khi mở khóa dưới đáy phễu chiết để rút lớp chất lỏng ở dưới chảy xuống bình tam giác, phải làm gì với nút nhám trên đỉnh phễu?",
        "en": "Before opening the bottom stopcock to drain the lower aqueous layer, what must you do with the top stopper?"
      },
      "options": {
        "vi": [
          "Ấn thật chặt nút nhám để tạo chân không bên trong",
          "Mở (tháo) nút nhám trên đỉnh phễu để cân bằng áp suất khí quyển thì chất lỏng mới chảy đều xuống được",
          "Giữ nút đóng kín và bóp mạnh thân phễu",
          "Đổ thêm nước nóng lên đỉnh nút"
        ],
        "en": [
          "Press the stopper tighter",
          "Remove the top stopper to equalize atmospheric pressure so liquid drains smoothly",
          "Squeeze the glass bulb",
          "Pour hot water over the stopper"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Trình tự lấy riêng hai lớp chất lỏng ra khỏi phễu chiết đúng kỹ thuật phòng thí nghiệm là:",
        "en": "What is the proper lab order for separating the two layers from a separatory funnel?"
      },
      "options": {
        "vi": [
          "Xả lớp hexane ở trên chảy qua vòi trước rồi mới xả lớp nước",
          "Dùng ống hút rút lớp dưới từ miệng trên",
          "Mở khóa xả lớp nước ở DƯỚI qua vòi vào bình 1 (khóa ngay tại mặt phân cách), rồi rót lớp hexane ở TRÊN qua miệng trên phễu vào bình 2",
          "Rót cả hai lớp qua miệng trên cùng lúc"
        ],
        "en": [
          "Drain hexane first through the stopcock",
          "Pipette the bottom layer out the top",
          "Drain the LOWER aqueous layer through the stopcock into flask 1, then pour the UPPER hexane layer out the top into flask 2",
          "Pour both out the top together"
        ]
      },
      "ans": 2
    }
  ],
  "h11_b15_hexane_br2": [
    {
      "q": {
        "vi": "Cho hỗn hợp hexane (C₆H₁₄) và nước bromine màu vàng cam vào ống nghiệm: ở điều kiện thường trong bóng tối so với khi chiếu đèn UV / đun nóng nhẹ (~50 °C), kết quả là:",
        "en": "Comparing hexane + bromine water in the dark at room temperature vs under UV light / gentle warming (~50 °C):"
      },
      "options": {
        "vi": [
          "Mất màu ngay lập tức trong bóng tối ở 0 °C",
          "Tạo kết tủa trắng dày đặc ngay khi lắc",
          "Không phản ứng ngay cả khi chiếu UV hay đun nóng",
          "Trong tối ở nhiệt độ phòng: KHÔNG mất màu (phân lớp); Khi chiếu đèn UV hoặc đun nóng: màu vàng cam nhạt dần đến mất màu do phản ứng thế Br₂"
        ],
        "en": [
          "Decolorizes instantly in the dark at 0 °C",
          "Forms thick white precipitate",
          "Unreactive even under UV/heat",
          "Dark/room temp: NO decolorization (2 layers); UV/heat: orange color fades via free-radical substitution"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Khi đặt mẩu giấy quỳ tím ẩm trên miệng ống nghiệm đang xảy ra phản ứng thế bromine vào hexane (chiếu UV), hiện tượng bổ sung khẳng định phản ứng THẾ (không phải phản ứng cộng) là:",
        "en": "Placing moist purple litmus at the tube mouth during UV bromination of hexane confirms SUBSTITUTION (not addition) because:"
      },
      "options": {
        "vi": [
          "Giấy quỳ tím ẩm chuyển sang màu ĐỎ do sản phẩm phụ khí HBr bay lên hòa tan tạo acid mạnh",
          "Không có khí phụ nào sinh ra",
          "Tạo kết tủa màu nâu đen MnO₂",
          "Giấy quỳ tím hóa xanh đậm"
        ],
        "en": [
          "Moist litmus turns RED due to evolved HBr gas forming hydrobromic acid",
          "No gaseous byproduct forms",
          "Brown MnO₂ precipitates",
          "Litmus turns deep blue"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phản ứng giữa alkane (hexane) và bromine khi có ánh sáng UV hoặc đun nóng thuộc loại phản ứng nào?",
        "en": "The UV- or heat-initiated reaction between hexane and Br₂ is classified as:"
      },
      "options": {
        "vi": [
          "Phản ứng cộng vào liên kết bội",
          "Phản ứng xà phòng hóa",
          "Phản ứng thế gốc tự do (halogen hóa alkane): C₆H₁₄ + Br₂ —(as/t°)→ C₆H₁₃Br + HBr↑",
          "Phản ứng trùng hợp mạch dài"
        ],
        "en": [
          "Addition across multiple bonds",
          "Saponification",
          "Free-radical substitution (alkane halogenation): C₆H₁₄ + Br₂ —(UV/heat)→ C₆H₁₃Br + HBr↑",
          "Polymerization"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Tại sao hexane (alkane) khá trơ về mặt hóa học ở điều kiện thường khi không có ánh sáng hay nhiệt độ?",
        "en": "Why are alkanes like hexane chemically unreactive at room temperature without light or heat?"
      },
      "options": {
        "vi": [
          "Vì alkane tan hoàn toàn trong nước tạo dung dịch trung tính",
          "Vì phân tử alkane có nhiều liên kết ba C≡C",
          "Vì phân tử alkane chỉ chứa các liên kết đơn σ (C–C và C–H) rất bền vững và ít phân cực",
          "Vì phân tử alkane không chứa nguyên tử carbon"
        ],
        "en": [
          "Alkanes dissolve completely in water",
          "Alkanes have C≡C triple bonds",
          "Alkanes contain only strong, nearly nonpolar σ single bonds (C–C and C–H)",
          "Alkanes lack carbon"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Trong hai chất: hexane (C₆H₁₄) và hex-1-ene (C₆H₁₂), chất nào làm mất màu nước bromine ngay ở nhiệt độ phòng trong bóng tối?",
        "en": "Between hexane (C₆H₁₄) and hex-1-ene (C₆H₁₂), which decolorizes bromine water immediately in the dark at room temperature?"
      },
      "options": {
        "vi": [
          "Chỉ hexane",
          "Cả hai đều không phản ứng",
          "Cả hai đều mất màu ngay lập tức",
          "Chỉ hex-1-ene (nhờ phản ứng cộng vào liên kết đôi C=C)"
        ],
        "en": [
          "Only hexane",
          "Neither",
          "Both immediately",
          "Only hex-1-ene (rapid addition across its C=C double bond)"
        ]
      },
      "ans": 3
    }
  ],
  "h11_b15_hexane_ox": [
    {
      "q": {
        "vi": "Khi lắc hexane (C₆H₁₄) với dung dịch KMnO₄ tím ở điều kiện thường (và cả khi đun nhẹ), hiện tượng quan sát được là:",
        "en": "Shaking hexane (C₆H₁₄) with purple aqueous KMnO₄ at room temperature (and gentle heat) shows:"
      },
      "options": {
        "vi": [
          "Chất lỏng tách 2 lớp (hexane nổi trên) và dung dịch KMnO₄ KHÔNG bị mất màu tím",
          "Hexane tan hoàn toàn vào KMnO₄ thành dung dịch xanh lục",
          "Dung dịch KMnO₄ mất màu tím ngay và tạo kết tủa nâu đen MnO₂",
          "Tạo kết tủa bạc trắng trên thành ống"
        ],
        "en": [
          "Two distinct layers form (hexane on top) and purple KMnO₄ is NOT decolorized",
          "Hexane dissolves into green liquid",
          "KMnO₄ decolorizes immediately with brown MnO₂↓",
          "Silver mirror forms"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi đốt khoảng 1 mL hexane trong bát sứ bằng que đóm đang cháy, hiện tượng là:",
        "en": "Igniting ~1 mL of hexane in a porcelain dish with a burning splint produces:"
      },
      "options": {
        "vi": [
          "Hexane không bắt cháy",
          "Hexane cháy sáng tỏa nhiều nhiệt với ngọn lửa vàng sáng (có ít muội nhẹ ở đỉnh nếu thiếu khí), tạo CO₂ và H₂O",
          "Phát sáng màu tím không tỏa nhiệt",
          "Cháy tạo kết tủa trắng dưới đáy bát"
        ],
        "en": [
          "Hexane does not ignite",
          "Hexane burns brightly and exothermically with a luminous yellow flame yielding CO₂ and H₂O",
          "Cold purple glow",
          "Leaves white solid crust"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Phương trình phản ứng oxi hóa hoàn toàn (đốt cháy) hexane C₆H₁₄ là:",
        "en": "What is the balanced equation for complete combustion of hexane (C₆H₁₄)?"
      },
      "options": {
        "vi": [
          "2C₆H₁₄ + 13O₂ → 12CO + 14H₂O",
          "C₆H₁₄ + 6O₂ → 6CO₂ + 7H₂",
          "2C₆H₁₄ + 19O₂ —(t°)→ 12CO₂ + 14H₂O",
          "C₆H₁₄ + 9O₂ → 6CO₂ + 7H₂O"
        ],
        "en": [
          "2C₆H₁₄ + 13O₂ → 12CO + 14H₂O",
          "C₆H₁₄ + 6O₂ → 6CO₂ + 7H₂",
          "2C₆H₁₄ + 19O₂ —(heat)→ 12CO₂ + 14H₂O",
          "C₆H₁₄ + 9O₂ → 6CO₂ + 7H₂O"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Thí nghiệm hexane không làm mất màu KMnO₄ nhưng cháy mạnh trong O₂ chứng minh:",
        "en": "Hexane resisting KMnO₄ while burning readily in O₂ demonstrates:"
      },
      "options": {
        "vi": [
          "KMnO₄ chỉ oxi hóa được các chất rắn",
          "Hexane có liên kết đôi C=C",
          "Alkane không thể tham gia bất kỳ phản ứng oxi hóa nào",
          "Alkane bền với chất oxi hóa thông thường như KMnO₄ (oxi hóa không hoàn toàn khó), nhưng dễ bị oxi hóa hoàn toàn (cháy) tỏa nhiệt lớn"
        ],
        "en": [
          "KMnO₄ only oxidizes solids",
          "Hexane has C=C bonds",
          "Alkanes never oxidize",
          "Alkanes resist aqueous oxidizers like KMnO₄ but undergo exothermic complete combustion readily"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vì sao tuyệt đối KHÔNG dùng nước để dập đám cháy xăng, dầu hoặc hexane?",
        "en": "Why must you NEVER use water to extinguish a gasoline, oil, or hexane fire?"
      },
      "options": {
        "vi": [
          "Vì nước làm hexane đổi màu",
          "Vì hexane/xăng nhẹ hơn nước và không tan trong nước nên nổi lên trên mặt nước khiến đám cháy lan rộng hơn",
          "Vì hexane nặng hơn nước làm sôi nước",
          "Vì nước phản ứng với hexane sinh ra khí H₂ nổ"
        ],
        "en": [
          "Water dyes hexane",
          "Hexane/gasoline is less dense than and immiscible with water, so it floats and spreads the fire",
          "Hexane sinks under water",
          "Water + hexane produces explosive H₂"
        ]
      },
      "ans": 1
    }
  ],
  "h11_b16_ethylene_full": [
    {
      "q": {
        "vi": "Trong phản ứng điều chế ethylene từ ethanol (H₂SO₄ đặc, 170 °C, tỉ lệ 1 : 2), H₂SO₄ đặc đóng vai trò:",
        "en": "In preparing ethylene from ethanol (conc. H₂SO₄, 170 °C, 1:2 volume ratio), conc. H₂SO₄ acts as:"
      },
      "options": {
        "vi": [
          "Chất xúc tác acid và chất háo nước (tách H₂O nội phân tử)",
          "Chất khử mạnh",
          "Dung môi trung tính hòa tan khí",
          "Chất chỉ thị nhận biết khí"
        ],
        "en": [
          "Acid catalyst and intramolecular dehydrating agent",
          "Strong reducing agent",
          "Neutral solvent",
          "Gas indicator"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vì sao cần dẫn khí sinh ra đi qua bình rửa khí chứa dung dịch NaOH (hoặc bông tẩm NaOH) trước khi sục vào nước Br₂ hay KMnO₄?",
        "en": "Why pass the generated ethylene through a NaOH scrubber before bubbling into Br₂ or KMnO₄?"
      },
      "options": {
        "vi": [
          "Để tăng tốc độ bay hơi của ethanol",
          "Để làm khô nước Br₂",
          "Hấp thụ các tạp chất khí acid SO₂, CO₂ sinh ra từ phản ứng phụ carbon hóa (vì SO₂ cũng làm mất màu Br₂ và KMnO₄ gây nhiễu)",
          "Để biến đổi C₂H₄ thành C₂H₆"
        ],
        "en": [
          "Speeds up ethanol boiling",
          "Dries bromine water",
          "Scrubs acidic SO₂/CO₂ side-products (since SO₂ also decolorizes Br₂ and KMnO₄)",
          "Converts C₂H₄ to C₂H₆"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Khi sục khí ethylene tinh khiết vào dung dịch KMnO₄ tím ở điều kiện thường, hiện tượng đúng là:",
        "en": "Bubbling purified ethylene into purple aqueous KMnO₄ at room temperature produces:"
      },
      "options": {
        "vi": [
          "Xuất hiện kết tủa trắng AgCl",
          "Không xảy ra phản ứng ở nhiệt độ phòng",
          "Dung dịch mất màu tím và xuất hiện kết tủa màu nâu đen MnO₂↓ (tạo ethylene glycol HO–CH₂–CH₂–OH)",
          "Màu tím chuyển sang xanh lam trong suốt"
        ],
        "en": [
          "White AgCl precipitates",
          "No reaction at room temperature",
          "Purple color disappears and dark-brown MnO₂↓ precipitates (forming ethylene glycol)",
          "Turns clear royal blue"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Trước khi châm lửa đốt dòng khí C₂H₄ ở đầu ống vuốt nhọn, điều kiện an toàn bắt buộc là gì?",
        "en": "Before igniting the C₂H₄ stream at the glass jet tip, what safety condition is mandatory?"
      },
      "options": {
        "vi": [
          "Tắt bình rửa khí NaOH đi",
          "Nút kín đầu ống dẫn khí",
          "Châm lửa ngay khi vừa bật bếp ở 30 °C",
          "Đợi khí C₂H₄ đẩy hết không khí trong hệ thống (đuổi khí đạt 100%) để tránh hỗn hợp nổ C₂H₄ + O₂"
        ],
        "en": [
          "Bypass the NaOH scrubber",
          "Plug the nozzle",
          "Ignite immediately at 30 °C",
          "Purge all air from the apparatus (100% air purge) first to prevent an explosive C₂H₄/O₂ mixture"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng oxi hóa ethylene bằng dung dịch KMnO₄ loãng là:",
        "en": "What is the balanced equation for ethylene oxidation by dilute aqueous KMnO₄?"
      },
      "options": {
        "vi": [
          "3C₂H₄ + 2KMnO₄ + 4H₂O → 3HO–CH₂–CH₂–OH + 2MnO₂↓ + 2KOH",
          "C₂H₄ + KMnO₄ → 2CO₂ + MnO₂ + KOH",
          "C₂H₄ + 2KMnO₄ + 2H₂O → 2CH₃COOH + 2MnO₂",
          "3C₂H₄ + KMnO₄ → 3C₂H₆ + MnO₂"
        ],
        "en": [
          "3C₂H₄ + 2KMnO₄ + 4H₂O → 3HO–CH₂–CH₂–OH + 2MnO₂↓ + 2KOH",
          "C₂H₄ + KMnO₄ → 2CO₂ + MnO₂ + KOH",
          "C₂H₄ + 2KMnO₄ + 2H₂O → 2CH₃COOH + 2MnO₂",
          "3C₂H₄ + KMnO₄ → 3C₂H₆ + MnO₂"
        ]
      },
      "ans": 0
    }
  ],
  "h11_b16_acetylene": [
    {
      "q": {
        "vi": "Trong phòng thí nghiệm, khí acetylene (C₂H₂) được điều chế nhanh bằng cách nhỏ từ từ nước vào chất rắn nào?",
        "en": "In the lab, acetylene gas (C₂H₂) is rapidly generated by dripping water onto which solid?"
      },
      "options": {
        "vi": [
          "Calcium carbide — đất đèn (CaC₂): CaC₂ + 2H₂O → C₂H₂↑ + Ca(OH)₂",
          "Iron(II) sulfide (FeS)",
          "Sodium chloride (NaCl)",
          "Calcium carbonate (CaCO₃)"
        ],
        "en": [
          "Calcium carbide (CaC₂): CaC₂ + 2H₂O → C₂H₂↑ + Ca(OH)₂",
          "Iron(II) sulfide (FeS)",
          "Sodium chloride (NaCl)",
          "Calcium carbonate (CaCO₃)"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi sục khí C₂H₂ qua ống dẫn khí vào dung dịch AgNO₃ trong NH₃ (thuốc thử Tollens), hiện tượng đặc trưng riêng của alk-1-yne là:",
        "en": "Bubbling C₂H₂ through a delivery tube into AgNO₃/NH₃ yields what signature alk-1-yne test?"
      },
      "options": {
        "vi": [
          "Tạo lớp gương bạc trắng sáng bám thành ống",
          "Không có hiện tượng gì",
          "Dung dịch chuyển màu xanh lam trong suốt",
          "Xuất hiện kết tủa màu VÀNG NHẠT của silver acetylide (Ag–C≡C–Ag↓)"
        ],
        "en": [
          "Shiny silver mirror on glass",
          "No visible change",
          "Clear royal-blue solution",
          "PALE YELLOW precipitate of silver acetylide (Ag–C≡C–Ag↓)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vì sao thí nghiệm sục khí C₂H₂ vào nước Br₂ hoặc AgNO₃/NH₃ BẮT BUỘC phải lắp nút cao su có ống dẫn khí kín nối từ ống phát khí sang ống thử?",
        "en": "Why must C₂H₂ testing with Br₂ or AgNO₃/NH₃ use a stoppered delivery tube connecting source to target?"
      },
      "options": {
        "vi": [
          "Để làm lạnh khí xuống −50 °C",
          "Vì khí C₂H₂ nặng hơn đá nên không bay lên được",
          "Để dẫn toàn bộ luồng khí C₂H₂ sục trực tiếp vào trong lòng dung dịch thử và tránh khí C₂H₂ dễ cháy thoát tự do ra phòng",
          "Để tạo chân không trong ống CaC₂"
        ],
        "en": [
          "Cools gas to −50 °C",
          "C₂H₂ is heavier than stone",
          "Channels C₂H₂ directly into the test liquid and prevents flammable gas leaking freely into the room",
          "Creates vacuum"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Tại sao cần nhỏ nước TỪ TỪ (từng giọt, hoặc dùng dung dịch NaCl bão hòa) vào CaC₂ thay vì đổ ồ ạt?",
        "en": "Why drip water SLOWLY (or saturated brine) onto CaC₂ instead of pouring rapidly?"
      },
      "options": {
        "vi": [
          "Để tạo ra khí CH₄ thay vì C₂H₂",
          "Phản ứng CaC₂ + 2H₂O xảy ra rất mãnh liệt và tỏa nhiệt mạnh; nhỏ từng giọt giúp kiểm soát tốc độ thoát khí C₂H₂ êm dịu an toàn",
          "Vì đổ nhiều nước sẽ ngăn phản ứng xảy ra",
          "Vì CaC₂ chỉ tan trong nước sôi"
        ],
        "en": [
          "Produces CH₄ instead",
          "CaC₂ + 2H₂O is very vigorous and exothermic; slow dripping controls C₂H₂ gas evolution safely",
          "Too much water stops reaction",
          "CaC₂ only dissolves in boiling water"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Đặc điểm cấu tạo nào cho phép acetylene (H–C≡C–H) phản ứng thế nguyên tử H bằng ion Ag⁺ trong AgNO₃/NH₃ (trong khi but-2-yne không có)?",
        "en": "Which structural feature allows acetylene (H–C≡C–H) to form Ag₂C₂↓ with AgNO₃/NH₃ (unlike but-2-yne)?"
      },
      "options": {
        "vi": [
          "Có nguyên tử hydrogen liên kết trực tiếp với nguyên tử carbon mang liên kết ba đầu mạch (≡C–H linh động)",
          "Chỉ có các liên kết đơn C–C",
          "Có nhóm hydroxyl –OH",
          "Có vòng thơm benzene"
        ],
        "en": [
          "Acidic terminal alkyne hydrogen bonded directly to a triply bonded carbon (≡C–H)",
          "Only single C–C bonds",
          "Hydroxyl –OH group",
          "Aromatic benzene ring"
        ]
      },
      "ans": 0
    }
  ],
  "h11_b17_nitrobenzene": [
    {
      "q": {
        "vi": "Hỗn hợp phản ứng dùng để nitro hóa benzene (C₆H₆) trong bài thực hành Hóa 11 KNTT gồm:",
        "en": "What reagent mixture is used to nitrate benzene (C₆H₆) in Grade 11 KNTT?"
      },
      "options": {
        "vi": [
          "NaNO₃ và NaOH đặc",
          "HNO₃ loãng 5% ở 0 °C",
          "HNO₃ đặc và H₂SO₄ đặc (hỗn hợp sunfonitric), đun cách thủy ổn định ở ~55–60 °C",
          "HCl đặc và KMnO₄"
        ],
        "en": [
          "NaNO₃ and conc. NaOH",
          "5% dilute HNO₃ at 0 °C",
          "Conc. HNO₃ and conc. H₂SO₄ (nitrating mixture), heated in a ~55–60 °C water bath",
          "Conc. HCl and KMnO₄"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Sau khi đun cách thủy ở ~58 °C rồi rót hỗn hợp phản ứng vào cốc nước lạnh, hiện tượng chứng minh tạo thành nitrobenzene (C₆H₅NO₂) là:",
        "en": "After 58 °C water-bath heating and pouring into cold water, what confirms nitrobenzene formation?"
      },
      "options": {
        "vi": [
          "Sủi bọt khí H₂ dữ dội",
          "Xuất hiện lớp chất lỏng sánh màu VÀNG NHẠT, không tan và CHÌM xuống ĐÁY cốc nước (vì D_nitrobenzene ≈ 1,20 g/mL > D_nước)",
          "Lớp chất lỏng không màu nổi lơ lửng trên mặt nước",
          "Toàn bộ tan hết tạo dung dịch tím đậm"
        ],
        "en": [
          "Vigorous H₂ fizzing",
          "A pale-YELLOW oily liquid insoluble in water SINKS to the BOTTOM (D ≈ 1.20 g/mL > water)",
          "Colorless liquid floats on top",
          "Dissolves into deep purple"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Tại sao phải khống chế nhiệt độ đun cách thủy phản ứng nitro hóa benzene ở khoảng 55–60 °C thay vì đun sôi 100 °C?",
        "en": "Why maintain the benzene nitration water bath around 55–60 °C rather than boiling at 100 °C?"
      },
      "options": {
        "vi": [
          "Hạn chế benzene dễ bay hơi (t_s = 80,1 °C) thất thoát độc hại và tránh phản ứng thế tiếp thành m-dinitrobenzene",
          "Vì HNO₃ đặc không phản ứng trên 65 °C",
          "Vì H₂SO₄ đặc bay hơi hết ở 70 °C",
          "Vì nitrobenzene bị đóng băng trên 60 °C"
        ],
        "en": [
          "Prevents volatile toxic benzene (b.p. 80.1 °C) from evaporating and minimizes over-nitration to dinitrobenzene",
          "HNO₃ stops reacting above 65 °C",
          "Conc. H₂SO₄ boils off at 70 °C",
          "Nitrobenzene freezes above 60 °C"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học của phản ứng nitro hóa benzene tạo nitrobenzene là:",
        "en": "What is the balanced equation for benzene nitration?"
      },
      "options": {
        "vi": [
          "C₆H₆ + HNO₃ → C₆H₆NO₃",
          "C₆H₆ + HNO₃ → C₆H₅NH₂ + O₂",
          "C₆H₆ + 3HNO₃ → C₆H₅NO₂ + 3H₂O",
          "C₆H₆ + HNO₃ (đặc) —(H₂SO₄ đặc, 55–60 °C)→ C₆H₅NO₂ + H₂O"
        ],
        "en": [
          "C₆H₆ + HNO₃ → C₆H₆NO₃",
          "C₆H₆ + HNO₃ → C₆H₅NH₂ + O₂",
          "C₆H₆ + 3HNO₃ → C₆H₅NO₂ + 3H₂O",
          "C₆H₆ + HNO₃ (conc.) —(conc. H₂SO₄, 55–60 °C)→ C₆H₅NO₂ + H₂O"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vai trò chính của H₂SO₄ đặc trong hỗn hợp nitro hóa benzene là:",
        "en": "What is the main role of conc. H₂SO₄ in benzene nitration?"
      },
      "options": {
        "vi": [
          "Làm dung môi trung hòa benzene",
          "Là nguồn cung cấp nguyên tố nitrogen",
          "Xúc tác tạo tác nhân electrophile nitronium (NO₂⁺) mạnh từ HNO₃ và hút nước sinh ra",
          "Tạo màu vàng cho nước lạnh"
        ],
        "en": [
          "Neutralizes benzene",
          "Supplies nitrogen atoms",
          "Catalyzes generation of the strong nitronium electrophile (NO₂⁺) from HNO₃ and absorbs water",
          "Dyes cold water yellow"
        ]
      },
      "ans": 2
    }
  ],
  "h11_b17_benzene_cl2": [
    {
      "q": {
        "vi": "Cho vài giọt benzene (C₆H₆) vào bình chứa khí Cl₂ màu vàng lục rồi bật đèn UV / chiếu ánh sáng mạnh, hiện tượng quan sát được là:",
        "en": "Adding benzene to a yellow-green Cl₂ flask and turning on strong UV light produces:"
      },
      "options": {
        "vi": [
          "Xuất hiện lớp dầu màu vàng chìm đáy",
          "Tạo dung dịch màu xanh lam trong suốt",
          "Màu vàng lục của Cl₂ nhạt dần và xuất hiện khói trắng mịn rồi tinh thể rắn màu trắng bám thành bình (C₆H₆Cl₆)",
          "Không phản ứng ngay cả khi chiếu UV mạnh"
        ],
        "en": [
          "Yellow oil sinks to bottom",
          "Clear blue solution",
          "Yellow-green Cl₂ fades as white smoke and white solid hexachlorocyclohexane (C₆H₆Cl₆) coat the walls",
          "No reaction even under strong UV"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Phương trình phản ứng cộng chlorine vào vòng benzene dưới tác dụng của ánh sáng tử ngoại (UV) là:",
        "en": "What is the balanced equation for UV-initiated addition of Cl₂ to benzene?"
      },
      "options": {
        "vi": [
          "C₆H₆ + 6Cl₂ —(UV)→ C₆Cl₆ + 6HCl",
          "C₆H₆ + Cl₂ → C₆H₆Cl₂",
          "C₆H₆ + Cl₂ —(UV)→ C₆H₅Cl + HCl",
          "C₆H₆ + 3Cl₂ —(UV)→ C₆H₆Cl₆ (1,2,3,4,5,6-hexachlorocyclohexane)"
        ],
        "en": [
          "C₆H₆ + 6Cl₂ —(UV)→ C₆Cl₆ + 6HCl",
          "C₆H₆ + Cl₂ → C₆H₆Cl₂",
          "C₆H₆ + Cl₂ —(UV)→ C₆H₅Cl + HCl",
          "C₆H₆ + 3Cl₂ —(UV)→ C₆H₆Cl₆ (hexachlorocyclohexane)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Khác với phản ứng cộng C₆H₆ + 3Cl₂ (có ánh sáng UV), nếu cho benzene tác dụng với Cl₂ có xúc tác bột Fe (hoặc FeCl₃) trong tối sẽ xảy ra phản ứng gì?",
        "en": "Unlike UV addition (C₆H₆ + 3Cl₂), reacting benzene + Cl₂ with Fe/FeCl₃ catalyst in the dark yields:"
      },
      "options": {
        "vi": [
          "Phản ứng THẾ vào vòng thơm tạo chlorobenzene (C₆H₅Cl) và khí HCl",
          "Phản ứng cộng tạo C₆H₆Cl₆ nhanh hơn",
          "Phản ứng cháy nổ hoàn toàn",
          "Không phản ứng"
        ],
        "en": [
          "Electrophilic aromatic SUBSTITUTION forming chlorobenzene (C₆H₅Cl) and HCl",
          "Faster addition to C₆H₆Cl₆",
          "Complete explosion",
          "No reaction"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Sản phẩm C₆H₆Cl₆ (trước đây gọi là thuốc trừ sâu 666) hiện nay bị cấm sử dụng trong nông nghiệp vì lí do nào?",
        "en": "Why is C₆H₆Cl₆ (formerly pesticide 666 / lindane mixture) banned in agriculture today?"
      },
      "options": {
        "vi": [
          "Vì nó tan hoàn toàn bay hơi hết trong 1 giây",
          "Rất độc đối với con người và động vật, cực kỳ khó phân hủy sinh học gây ô nhiễm môi trường lâu dài",
          "Vì nó biến thành đường glucose",
          "Vì nó làm cây trồng phát triển quá nhanh"
        ],
        "en": [
          "Evaporates within 1 second",
          "Highly toxic to humans/wildlife and extremely persistent in the environment (POP)",
          "Turns into glucose",
          "Makes crops grow too fast"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Trong bình phản ứng trước khi bật đèn UV (ở trong tối không có bột Fe), hỗn hợp C₆H₆ + Cl₂ như thế nào?",
        "en": "Before turning on UV light (dark, no Fe catalyst), how does the C₆H₆ + Cl₂ flask behave?"
      },
      "options": {
        "vi": [
          "Tạo kết tủa đỏ gạch ngay",
          "Chuyển thành dung dịch màu tím",
          "Hầu như không phản ứng; màu vàng lục của khí Cl₂ giữ nguyên",
          "Phản ứng ngay lập tức tạo khói trắng"
        ],
        "en": [
          "Brick-red precipitate",
          "Turns purple",
          "Virtually no reaction; yellow-green Cl₂ persists",
          "Reacts immediately with white smoke"
        ]
      },
      "ans": 2
    }
  ],
  "h11_b17_toluene_kmno4": [
    {
      "q": {
        "vi": "Cho dung dịch KMnO₄ tím lần lượt vào ống chứa benzene (C₆H₆) và ống chứa toluene (C₆H₅CH₃) ở nhiệt độ thường rồi đun cách thủy (~80 °C). Hiện tượng đúng là:",
        "en": "Treating benzene vs toluene with purple aqueous KMnO₄ at room temp and then heating (~80 °C) shows:"
      },
      "options": {
        "vi": [
          "Cả benzene và toluene đều làm mất màu KMnO₄ ngay ở 25 °C",
          "Cả hai đều không phản ứng ngay cả khi đun nóng",
          "Ở nhiệt độ thường cả hai không mất màu; khi đun nóng: ống toluene làm MẤT MÀU TÍM KMnO₄ và tạo kết tủa nâu đen MnO₂↓, còn ống benzene vẫn giữ nguyên màu tím!",
          "Chỉ benzene làm mất màu KMnO₄ khi đun nóng"
        ],
        "en": [
          "Both decolorize KMnO₄ cold",
          "Neither reacts even when heated",
          "Neither reacts cold; on heating: toluene DECOLORIZES purple KMnO₄ forming brown MnO₂↓ while benzene stays purple!",
          "Only benzene decolorizes hot KMnO₄"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Trong môi trường trung tính (không thêm H₂SO₄), sản phẩm hữu cơ và vô cơ chính khi đun nóng toluene với KMnO₄ là:",
        "en": "In neutral medium (no H₂SO₄ added), what are the main products of heating toluene with KMnO₄?"
      },
      "options": {
        "vi": [
          "Nitrobenzene và KCl",
          "Benzoic acid tự do (C₆H₅COOH) và dung dịch MnSO₄ trong suốt không tủa",
          "Potassium benzoate (C₆H₅COOK), kết tủa nâu đen MnO₂↓, KOH và H₂O",
          "CO₂ và H₂O hoàn toàn"
        ],
        "en": [
          "Nitrobenzene and KCl",
          "Free benzoic acid and clear MnSO₄ with no precipitate",
          "Potassium benzoate (C₆H₅COOK), dark-brown MnO₂↓, KOH, and H₂O",
          "Only CO₂ and H₂O"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Nếu tiến hành oxi hóa toluene bằng KMnO₄ trong môi trường ACID (có thêm H₂SO₄ loãng) khi đun nóng, hiện tượng khác biệt rõ rệt là:",
        "en": "If toluene is heated with KMnO₄ in ACIDIC medium (with dilute H₂SO₄), how does the observation differ?"
      },
      "options": {
        "vi": [
          "Tạo lượng kết tủa MnO₂ nhiều gấp 5 lần",
          "Phản ứng không xảy ra trong môi trường acid",
          "Dung dịch chuyển màu xanh lam đậm",
          "Dung dịch mất màu tím tạo dung dịch trong suốt (Mn²⁺ trong MnSO₄, không có tủa nâu đen MnO₂) và tách tinh thể benzoic acid C₆H₅COOH trắng khi làm nguội"
        ],
        "en": [
          "5× more brown MnO₂ precipitates",
          "Reaction fails in acid",
          "Turns deep blue",
          "Purple fades to clear solution (Mn²⁺, no brown MnO₂ precipitate) and white benzoic acid crystals appear on cooling"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nhờ phản ứng đun nóng với dung dịch KMnO₄, ta có thể phân biệt được cặp chất lỏng không màu nào sau đây?",
        "en": "Heating with aqueous KMnO₄ cleanly distinguishes which pair of colorless liquids?"
      },
      "options": {
        "vi": [
          "Benzene (không phản ứng) và Toluene (mất màu tím khi đun nóng)",
          "Ethylene và Acetylene",
          "NaCl và KCl",
          "Hexane và Benzene"
        ],
        "en": [
          "Benzene (unreactive) vs Toluene (decolorizes when heated)",
          "Ethylene vs Acetylene",
          "NaCl vs KCl",
          "Hexane vs Benzene"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Hệ số cân bằng của phương trình C₆H₅CH₃ + 2KMnO₄ —(t°)→ C₆H₅COOK + 2MnO₂↓ + KOH + H₂O cho thấy 1 mol toluene cần bao nhiêu mol KMnO₄?",
        "en": "From C₆H₅CH₃ + 2KMnO₄ → C₆H₅COOK + 2MnO₂↓ + KOH + H₂O, how many moles of KMnO₄ react per 1 mol toluene?"
      },
      "options": {
        "vi": [
          "1 mol KMnO₄",
          "6 mol KMnO₄",
          "2 mol KMnO₄",
          "4 mol KMnO₄"
        ],
        "en": [
          "1 mol KMnO₄",
          "6 mol KMnO₄",
          "2 mol KMnO₄",
          "4 mol KMnO₄"
        ]
      },
      "ans": 2
    }
  ],
  "h11_b19_bromoethane": [
    {
      "q": {
        "vi": "Trong thí nghiệm thủy phân bromoethane (C₂H₅Br) bằng dung dịch NaOH đun nóng, trước khi nhỏ AgNO₃ để kiểm tra ion Br⁻, bước BẮT BUỘC phải thực hiện là:",
        "en": "After heating bromoethane (C₂H₅Br) with NaOH, what step is MANDATORY before adding AgNO₃ to detect Br⁻?"
      },
      "options": {
        "vi": [
          "Thêm tiếp dung dịch NaOH đặc cho kiềm mạnh hơn",
          "Thêm dung dịch HCl đặc vào mẫu thử",
          "Đun sôi cho cạn khô hoàn toàn",
          "Acid hóa phần dung dịch nước bằng dung dịch HNO₃ loãng (để trung hòa hoàn toàn NaOH dư)"
        ],
        "en": [
          "Add extra conc. NaOH",
          "Add conc. HCl",
          "Evaporate to dryness",
          "Acidify the aqueous layer with dilute HNO₃ to neutralize all excess NaOH"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Điều gì xảy ra nếu QUÊN acid hóa bằng HNO₃ mà nhỏ ngay AgNO₃ vào dung dịch thủy phân còn dư NaOH?",
        "en": "What happens if you FORGET to acidify with HNO₃ before adding AgNO₃ to the alkaline hydrolysate?"
      },
      "options": {
        "vi": [
          "Ion OH⁻ dư phản ứng ngay với Ag⁺ tạo kết tủa NÂU XÁM của Ag₂O↓ (2Ag⁺ + 2OH⁻ → Ag₂O↓ + H₂O) che lấp kết tủa vàng nhạt AgBr!",
          "Tạo lớp gương bạc trên thành ống",
          "Không có kết tủa nào hình thành",
          "Kết tủa vàng nhạt AgBr xuất hiện sắc nét hơn"
        ],
        "en": [
          "Excess OH⁻ precipitates BROWN-GREY Ag₂O↓ (2Ag⁺ + 2OH⁻ → Ag₂O↓ + H₂O), masking pale-yellow AgBr!",
          "Silver mirror forms",
          "No precipitate forms",
          "Sharper pale-yellow AgBr forms"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Sau khi đã acid hóa đúng bằng HNO₃ loãng rồi nhỏ dung dịch AgNO₃, hiện tượng khẳng định đã xảy ra phản ứng thủy phân tạo ion Br⁻ là:",
        "en": "After properly acidifying with dilute HNO₃ and adding AgNO₃, what confirms hydrolysis released Br⁻?"
      },
      "options": {
        "vi": [
          "Sủi bọt khí màu vàng lục",
          "Xuất hiện kết tủa màu VÀNG NHẠT của AgBr↓ (không tan trong HNO₃)",
          "Xuất hiện kết tủa nâu xám Ag₂O↓",
          "Dung dịch chuyển màu xanh lam"
        ],
        "en": [
          "Yellow-green gas",
          "Pale-YELLOW AgBr↓ precipitate (insoluble in HNO₃)",
          "Brown-grey Ag₂O↓",
          "Blue solution"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Vì sao trong bước đầu rửa bromoethane bằng nước cất lắc nhẹ rồi gạn bỏ lớp nước trên trước khi thêm NaOH?",
        "en": "Why wash bromoethane with distilled water and decant before adding NaOH?"
      },
      "options": {
        "vi": [
          "Vì nước lạnh thủy phân hết C₂H₅Br ngay",
          "Để hòa tan hoàn toàn C₂H₅Br vào nước",
          "Loại bỏ ion Br⁻ tạp chất có sẵn (nếu có) để khẳng định kết tủa AgBr thu được sau phản ứng thực sự sinh ra từ quá trình thủy phân C₂H₅Br",
          "Để tách màu tím của C₂H₅Br"
        ],
        "en": [
          "Cold water hydrolyzes C₂H₅Br completely",
          "Dissolves all C₂H₅Br",
          "Removes any pre-existing Br⁻ impurity so the final AgBr test genuinely proves hydrolysis",
          "Removes purple color"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Phương trình hóa học của phản ứng thủy phân bromoethane trong dung dịch NaOH đun nóng là:",
        "en": "What is the balanced equation for heating bromoethane with aqueous NaOH?"
      },
      "options": {
        "vi": [
          "C₂H₅Br + NaOH → C₂H₄ + NaBr + H₂O (xảy ra khi dùng NaOH/ethanol)",
          "C₂H₅Br + 2NaOH → C₂H₅ONa + NaBr + H₂O",
          "C₂H₅Br + NaOH → CH₃COOH + NaBr",
          "C₂H₅Br + NaOH —(t°)→ C₂H₅OH + NaBr"
        ],
        "en": [
          "C₂H₅Br + NaOH → C₂H₄ + NaBr + H₂O (alcoholic NaOH)",
          "C₂H₅Br + 2NaOH → C₂H₅ONa + NaBr + H₂O",
          "C₂H₅Br + NaOH → CH₃COOH + NaBr",
          "C₂H₅Br + NaOH —(heat)→ C₂H₅OH + NaBr"
        ]
      },
      "ans": 3
    }
  ],
  "h11_b20_ethanol_burn": [
    {
      "q": {
        "vi": "Trong thí nghiệm đốt cháy ethanol 90° trong bát sứ (SGK Hóa 11 KNTT), ngọn lửa và sản phẩm cháy hoàn toàn là:",
        "en": "Burning 90° ethanol in a porcelain dish (Grade 11 KNTT) produces what flame and complete combustion products?"
      },
      "options": {
        "vi": [
          "Ngọn lửa xanh lam êm dịu tỏa nhiệt mạnh; sản phẩm gồm CO₂ và H₂O (tỉ lệ mol n_H₂O > n_CO₂)",
          "Ngọn lửa đỏ tím; tạo n_CO₂ > n_H₂O",
          "Không cháy vì có 10% nước",
          "Ngọn lửa khói đen dày đặc; chỉ tạo CO"
        ],
        "en": [
          "Calm pale-blue exothermic flame yielding CO₂ and H₂O (with n_H₂O > n_CO₂)",
          "Red-violet flame with n_CO₂ > n_H₂O",
          "Will not ignite due to 10% water",
          "Heavy black soot yielding CO only"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi đốt cháy hoàn toàn 1 mol alcohol no, đơn chức, mạch hở (C_nH_{2n+2}O), mối quan hệ giữa số mol H₂O và số mol CO₂ là:",
        "en": "Complete combustion of 1 mol saturated acyclic monohydric alcohol (C_nH_{2n+2}O) gives what n_H₂O vs n_CO₂ relation?"
      },
      "options": {
        "vi": [
          "n_H₂O = n_CO₂",
          "n_H₂O = 2 · n_CO₂",
          "n_H₂O < n_CO₂",
          "n_H₂O − n_CO₂ = n_alcohol (luôn có n_H₂O > n_CO₂)"
        ],
        "en": [
          "n_H₂O = n_CO₂",
          "n_H₂O = 2 · n_CO₂",
          "n_H₂O < n_CO₂",
          "n_H₂O − n_CO₂ = n_alcohol (always n_H₂O > n_CO₂)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nhiệt lượng tỏa ra lớn khi đốt ethanol (Δ_rH°₂₉₈ ≈ −1367 kJ/mol) giải thích ứng dụng thực tế nào?",
        "en": "The large combustion enthalpy of ethanol (Δ_rH° ≈ −1367 kJ/mol) underpins which application?"
      },
      "options": {
        "vi": [
          "Làm chất cách nhiệt tủ lạnh",
          "Làm chất chống cháy cho tòa nhà",
          "Làm nhiên liệu cho đèn cồn PTN, cồn khô và phối trộn xăng sinh học E5/E10",
          "Làm vật liệu xây dựng"
        ],
        "en": [
          "Refrigerator insulation",
          "Fire-retardant coating",
          "Fuel for lab spirit lamps, solid alcohol stoves, and E5/E10 bio-gasoline",
          "Building material"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Phản ứng đốt cháy ethanol cần lượng O₂ vừa đủ là bao nhiêu mol cho 2 mol C₂H₅OH?",
        "en": "How many moles of O₂ are required for complete combustion of 2 mol C₂H₅OH?"
      },
      "options": {
        "vi": [
          "2 mol O₂",
          "6 mol O₂ (theo 2C₂H₅OH + 6O₂ → 4CO₂ + 6H₂O)",
          "3 mol O₂",
          "4 mol O₂"
        ],
        "en": [
          "2 mol O₂",
          "6 mol O₂ (from 2C₂H₅OH + 6O₂ → 4CO₂ + 6H₂O)",
          "3 mol O₂",
          "4 mol O₂"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Khi bát sứ chứa cồn đang cháy, biện pháp dập tắt nhanh và an toàn nhất là:",
        "en": "What is the safest, fastest way to extinguish burning ethanol in a porcelain dish?"
      },
      "options": {
        "vi": [
          "Úp đĩa sứ/nắp kính kín lên miệng bát để cắt nguồn oxygen (không đổ nước làm loang cồn cháy)",
          "Đổ thêm nước cất vào bát đang cháy",
          "Cầm bát chạy nhanh ra ngoài",
          "Thổi mạnh hơi từ miệng vào bát"
        ],
        "en": [
          "Cover with a porcelain lid or watch glass to cut off oxygen (do not splash water)",
          "Pour water into the burning dish",
          "Run while carrying the burning dish",
          "Blow directly on it"
        ]
      },
      "ans": 0
    }
  ],
  "h11_b20_glycerol_cuoh2": [
    {
      "q": {
        "vi": "Cho dung dịch CuSO₄ tác dụng với NaOH dư trong 2 ống nghiệm để tạo kết tủa Cu(OH)₂ xanh lam, sau đó nhỏ ethanol vào ống 1 và glycerol vào ống 2 rồi lắc đều. Hiện tượng là:",
        "en": "Adding ethanol to tube 1 and glycerol to tube 2 (both containing fresh blue Cu(OH)₂ precipitate) and shaking gives:"
      },
      "options": {
        "vi": [
          "Chỉ ống ethanol hòa tan Cu(OH)₂",
          "Cả hai ống đều hòa tan Cu(OH)₂ thành xanh lam đậm",
          "Ống 1 (ethanol): kết tủa Cu(OH)₂ KHÔNG tan; Ống 2 (glycerol): kết tủa tan hết tạo dung dịch phức đồng(II) màu XANH LAM ĐẬM trong suốt",
          "Ống glycerol tạo kết tủa đỏ gạch ngay ở nhiệt độ phòng"
        ],
        "en": [
          "Only ethanol dissolves Cu(OH)₂",
          "Both dissolve Cu(OH)₂",
          "Tube 1 (ethanol): Cu(OH)₂ stays UNDISSOLVED; Tube 2 (glycerol): dissolves into a clear DEEP ROYAL-BLUE complex solution",
          "Glycerol forms brick-red precipitate cold"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Đặc điểm cấu tạo nào giúp glycerol (CH₂OH–CHOH–CH₂OH) hòa tan được Cu(OH)₂ ở nhiệt độ thường?",
        "en": "Which structural feature allows glycerol to dissolve Cu(OH)₂ at room temperature?"
      },
      "options": {
        "vi": [
          "Có 1 nhóm –OH duy nhất",
          "Có vòng thơm 6 cạnh",
          "Có các nhóm –OH nằm ở những nguyên tử carbon LIỀN KỀ nhau (polyalcohol kề nhau)",
          "Có nhóm aldehyde –CHO"
        ],
        "en": [
          "A single –OH group",
          "A 6-membered aromatic ring",
          "Adjacent hydroxyl (–OH) groups on neighboring carbon atoms (vicinal polyol)",
          "An aldehyde –CHO group"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Trong hai chất propane-1,2-diol và propane-1,3-diol, chất nào KHÔNG hòa tan được Cu(OH)₂ ở nhiệt độ thường?",
        "en": "Between propane-1,2-diol and propane-1,3-diol, which does NOT dissolve Cu(OH)₂ at room temperature?"
      },
      "options": {
        "vi": [
          "Propane-1,3-diol (vì hai nhóm –OH không gắn trên hai carbon liền kề nhau)",
          "Cả hai đều không hòa tan",
          "Cả hai đều hòa tan rất tốt",
          "Propane-1,2-diol"
        ],
        "en": [
          "Propane-1,3-diol (its two –OH groups are not on adjacent carbons)",
          "Neither dissolves it",
          "Both dissolve it readily",
          "Propane-1,2-diol"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình phản ứng tạo phức xanh lam đậm giữa glycerol và Cu(OH)₂ có tỉ lệ mol glycerol : Cu(OH)₂ là:",
        "en": "What is the glycerol : Cu(OH)₂ molar ratio in forming the deep-blue copper(II) glycerolate complex?"
      },
      "options": {
        "vi": [
          "1 : 1",
          "3 : 1",
          "1 : 2",
          "2 : 1 (2C₃H₅(OH)₃ + Cu(OH)₂ → [C₃H₅(OH)₂O]₂Cu + 2H₂O)"
        ],
        "en": [
          "1 : 1",
          "3 : 1",
          "1 : 2",
          "2 : 1 (2C₃H₅(OH)₃ + Cu(OH)₂ → [C₃H₅(OH)₂O]₂Cu + 2H₂O)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phản ứng với Cu(OH)₂ ở nhiệt độ thường dùng để phân biệt nhanh cặp chất lỏng nào sau đây?",
        "en": "The room-temperature Cu(OH)₂ test readily distinguishes which pair of liquids?"
      },
      "options": {
        "vi": [
          "Glycerol và Glucose ở nhiệt độ thường",
          "Methanol và Ethanol",
          "Ethanol và Glycerol (hoặc Ethylene glycol)",
          "Benzene và Toluene"
        ],
        "en": [
          "Glycerol vs Glucose at room temp",
          "Methanol vs Ethanol",
          "Ethanol vs Glycerol (or Ethylene glycol)",
          "Benzene vs Toluene"
        ]
      },
      "ans": 2
    }
  ],
  "h11_b21_phenol_base": [
    {
      "q": {
        "vi": "Cho hỗn hợp phenol (C₆H₅OH) với nước (vẩn đục trắng do phenol ít tan ở nhiệt độ thường) vào 2 ống nghiệm, sau đó thêm NaOH vào ống 1 và Na₂CO₃ vào ống 2. Hiện tượng là:",
        "en": "Adding NaOH to tube 1 and Na₂CO₃ to tube 2 (both containing cloudy aqueous phenol suspension) shows:"
      },
      "options": {
        "vi": [
          "Cả hai ống đều tan trong suốt dần (ống NaOH tan nhanh thành C₆H₅ONa; ống Na₂CO₃ tan thành C₆H₅ONa + NaHCO₃, KHÔNG sủi bọt khí CO₂)",
          "Chỉ ống NaOH tan, ống Na₂CO₃ hoàn toàn không phản ứng",
          "Cả hai ống tạo kết tủa vàng đậm",
          "Cả hai ống đều sủi bọt khí CO₂ mãnh liệt"
        ],
        "en": [
          "Both become clear (NaOH yields C₆H₅ONa; Na₂CO₃ yields C₆H₅ONa + NaHCO₃ with NO CO₂ bubbles)",
          "Only NaOH reacts; Na₂CO₃ does nothing",
          "Both form yellow precipitate",
          "Both fizz CO₂ vigorously"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vì sao phenol tác dụng được với Na₂CO₃ tạo NaHCO₃ nhưng KHÔNG giải phóng khí CO₂?",
        "en": "Why does phenol react with Na₂CO₃ to form NaHCO₃ without evolving CO₂ gas?"
      },
      "options": {
        "vi": [
          "Vì phenol có tính acid mạnh hơn HCl",
          "Vì khí CO₂ tan hoàn toàn trong phenol",
          "Vì phenol không chứa nguyên tử H linh động",
          "Vì lực acid của phenol (pK_a ≈ 10,0) nằm giữa nấc 1 và nấc 2 của H₂CO₃: H₂CO₃ (6,35) > C₆H₅OH (10,0) > HCO₃⁻ (10,33)"
        ],
        "en": [
          "Phenol is stronger than HCl",
          "CO₂ dissolves completely in phenol",
          "Phenol has no acidic H",
          "Phenol’s acidity (pK_a ≈ 10.0) lies between H₂CO₃ (6.35) and HCO₃⁻ (10.33)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nếu sục khí CO₂ vào dung dịch trong suốt C₆H₅ONa (sodium phenolate), hiện tượng gì xảy ra?",
        "en": "Bubbling CO₂ gas into clear aqueous C₆H₅ONa (sodium phenolate) produces:"
      },
      "options": {
        "vi": [
          "Sủi bọt khí H₂ mạnh",
          "Dung dịch chuyển sang màu tím sẫm",
          "Dung dịch bị vẩn đục trắng trở lại do tái tạo phenol ít tan (C₆H₅ONa + CO₂ + H₂O → C₆H₅OH↓ + NaHCO₃)",
          "Không có hiện tượng gì"
        ],
        "en": [
          "Strong H₂ fizzing",
          "Turns dark purple",
          "Solution turns cloudy white again as poorly soluble phenol precipitates (C₆H₅ONa + CO₂ + H₂O → C₆H₅OH + NaHCO₃)",
          "No change"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Khác với ethanol (không tác dụng NaOH), vì sao nhóm –OH của phenol lại có tính acid yếu phản ứng được với NaOH?",
        "en": "Unlike ethanol (unreactive with NaOH), why is phenol’s –OH group weakly acidic enough to react with NaOH?"
      },
      "options": {
        "vi": [
          "Vì phân tử phenol nặng hơn ethanol",
          "Vì vòng benzene đẩy electron rất mạnh",
          "Ảnh hưởng hút electron của vòng thơm benzene làm phân cực mạnh liên kết O–H, giúp tách proton H⁺ dễ hơn",
          "Vì phenol không có nguyên tử oxygen"
        ],
        "en": [
          "Phenol has higher molar mass",
          "Benzene strongly donates electrons",
          "The electron-withdrawing aromatic ring polarizes the O–H bond and stabilizes the phenoxide ion",
          "Phenol lacks oxygen"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Lưu ý an toàn quan trọng khi thao tác với phenol rắn hoặc dung dịch phenol đặc là:",
        "en": "What is the critical safety precaution when handling phenol?"
      },
      "options": {
        "vi": [
          "Phenol rất độc và gây bỏng nặng ăn mòn da khi tiếp xúc trực tiếp; cần tránh dính da và thao tác gọn với lượng nhỏ",
          "Phenol tự bốc cháy trong nước",
          "Phenol chỉ độc ở dạng khí ở 500 °C",
          "Phenol hoàn toàn vô hại có thể chạm tay"
        ],
        "en": [
          "Phenol is highly toxic and causes severe chemical skin burns; avoid all skin contact and use small quantities",
          "Spontaneously ignites in water",
          "Only toxic at 500 °C",
          "Harmless to touch"
        ]
      },
      "ans": 0
    }
  ],
  "h11_b21_phenol_br2": [
    {
      "q": {
        "vi": "Khi nhỏ vài giọt nước bromine (Br₂) màu vàng cam vào dung dịch phenol (C₆H₅OH) không màu ở nhiệt độ thường, hiện tượng đặc trưng là:",
        "en": "Adding orange-amber bromine water to aqueous phenol at room temperature produces:"
      },
      "options": {
        "vi": [
          "Dung dịch phân lớp không phản ứng khi chưa đun nóng",
          "Xuất hiện kết tủa màu nâu đen MnO₂",
          "Sủi bọt khí không màu mùi trứng thối",
          "Nước bromine mất màu ngay lập tức và xuất hiện KẾT TỦA TRẮNG dày đặc của 2,4,6-tribromophenol"
        ],
        "en": [
          "Separates into two unreactive layers",
          "Brown-black MnO₂ precipitates",
          "Rotten-egg gas bubbles",
          "Bromine water decolorizes immediately with a dense WHITE precipitate of 2,4,6-tribromophenol"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng giữa phenol và nước bromine dư là:",
        "en": "What is the balanced equation for phenol reacting with excess bromine water?"
      },
      "options": {
        "vi": [
          "C₆H₅OH + 3Br₂ → C₆H₅Br₆OH",
          "C₆H₅OH + 2Br₂ → C₆H₃Br₂OH + 2HBr",
          "C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ (trắng) + 3HBr",
          "C₆H₅OH + Br₂ → C₆H₄BrOH + HBr"
        ],
        "en": [
          "C₆H₅OH + 3Br₂ → C₆H₅Br₆OH",
          "C₆H₅OH + 2Br₂ → C₆H₃Br₂OH + 2HBr",
          "C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ (white) + 3HBr",
          "C₆H₅OH + Br₂ → C₆H₄BrOH + HBr"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao phenol phản ứng thế bromine dễ dàng hơn rất nhiều so với benzene (xảy ra ngay với nước Br₂, không cần bột Fe hay đun nóng)?",
        "en": "Why does phenol undergo bromination far more readily than benzene (instantaneously with Br₂ water, no Fe catalyst)?"
      },
      "options": {
        "vi": [
          "Nhóm –OH phá vỡ hoàn toàn vòng benzene thành mạch hở",
          "Nhóm –OH đẩy cặp electron liên hợp vào vòng thơm làm tăng mật độ electron ở các vị trí ortho (2, 6) và para (4)",
          "Vì nước trong nước bromine là chất xúc tác cho benzene",
          "Vì phenol nhẹ hơn benzene"
        ],
        "en": [
          "–OH breaks the ring open",
          "The –OH group donates electron density into the ring, strongly activating the ortho (2,6) and para (4) positions",
          "Water catalyzes benzene bromination",
          "Phenol is lighter than benzene"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Tên gọi hệ thống (IUPAC) của kết tủa trắng tạo thành từ phản ứng phenol + nước Br₂ dư là:",
        "en": "What is the IUPAC name of the white precipitate formed from phenol + excess Br₂ water?"
      },
      "options": {
        "vi": [
          "2,4,6-tribromophenol",
          "2,3,4-tribromophenol",
          "1,3,5-tribromophenol",
          "bromobenzene"
        ],
        "en": [
          "2,4,6-tribromophenol",
          "2,3,4-tribromophenol",
          "1,3,5-tribromophenol",
          "bromobenzene"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phản ứng tạo kết tủa trắng với nước Br₂ được ứng dụng trong phân tích để:",
        "en": "The white precipitate reaction with bromine water is used analytically to:"
      },
      "options": {
        "vi": [
          "Đo độ cứng của nước máy",
          "Chuẩn độ dung dịch NaCl",
          "Nhận biết riêng alkane mạch dài",
          "Nhận biết nhanh phenol (hoặc aniline) trong dung dịch loãng"
        ],
        "en": [
          "Measure water hardness",
          "Titrate NaCl",
          "Identify long-chain alkanes",
          "Quickly detect phenol (or aniline) in dilute aqueous solution"
        ]
      },
      "ans": 3
    }
  ],
  "h11_b21_picric": [
    {
      "q": {
        "vi": "Khi đun nóng nhẹ hỗn hợp phenol, H₂SO₄ đặc và HNO₃ đặc rồi làm lạnh (hoặc rót vào nước lạnh), hiện tượng đặc trưng là:",
        "en": "Gently warming phenol with conc. H₂SO₄ and conc. HNO₃ then cooling/diluting produces:"
      },
      "options": {
        "vi": [
          "Xuất hiện kết tủa trắng không tan",
          "Tạo lớp dầu không màu nổi trên mặt nước",
          "Xuất hiện kết tủa tinh thể màu VÀNG TƯƠI của 2,4,6-trinitrophenol (picric acid)",
          "Dung dịch chuyển màu xanh lam trong suốt"
        ],
        "en": [
          "White precipitate",
          "Colorless floating oil",
          "Bright YELLOW crystalline precipitate of 2,4,6-trinitrophenol (picric acid)",
          "Clear blue solution"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Phương trình phản ứng nitro hóa phenol tạo picric acid là:",
        "en": "What is the balanced equation for nitrating phenol to picric acid?"
      },
      "options": {
        "vi": [
          "C₆H₅OH + 3HNO₃ → C₆H₅(NO₃)₃ + 3H₂O",
          "C₆H₅OH + 3HNO₃ (đặc) —(H₂SO₄ đặc, t°)→ C₆H₂(NO₂)₃OH↓ + 3H₂O",
          "C₆H₅OH + HNO₃ → C₆H₅NO₂ + H₂O",
          "C₆H₅OH + 2HNO₃ → C₆H₃(NO₂)₂OH + 2H₂O"
        ],
        "en": [
          "C₆H₅OH + 3HNO₃ → C₆H₅(NO₃)₃ + 3H₂O",
          "C₆H₅OH + 3HNO₃ (conc.) —(conc. H₂SO₄, heat)→ C₆H₂(NO₂)₃OH↓ + 3H₂O",
          "C₆H₅OH + HNO₃ → C₆H₅NO₂ + H₂O",
          "C₆H₅OH + 2HNO₃ → C₆H₃(NO₂)₂OH + 2H₂O"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Nhờ ba nhóm hút electron mạnh –NO₂ gắn ở vị trí 2, 4, 6, tính acid của picric acid so với phenol ban đầu như thế nào?",
        "en": "Because of three strongly electron-withdrawing –NO₂ groups at positions 2, 4, and 6, how does picric acid’s acidity compare to phenol?"
      },
      "options": {
        "vi": [
          "Mạnh hơn rất nhiều (pK_a ≈ 0,4, mạnh gần tương đương acid vô cơ và làm quỳ tím hóa đỏ đậm)",
          "Bằng đúng tính acid của nước cất",
          "Không còn tính acid mà trở thành base mạnh",
          "Yếu hơn phenol ban đầu"
        ],
        "en": [
          "Dramatically stronger (pK_a ≈ 0.4, comparable to mineral acids, turning litmus deep red)",
          "Equal to distilled water",
          "Becomes a strong base",
          "Weaker than phenol"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Cảnh báo an toàn đặc biệt đối với tinh thể picric acid (2,4,6-trinitrophenol) là:",
        "en": "What special safety hazard applies to dry picric acid crystals?"
      },
      "options": {
        "vi": [
          "Picric acid là phẩm màu thực phẩm an toàn",
          "Picric acid dùng làm nước giải khát",
          "Picric acid không cháy ở mọi nhiệt độ",
          "Picric acid khô rất nhạy nổ khi va đập hoặc đun nóng mạnh; chỉ điều chế lượng siêu nhỏ và giữ ẩm/xử lí ngay sau thí nghiệm"
        ],
        "en": [
          "Safe food coloring",
          "Used in beverages",
          "Completely non-flammable",
          "Dry picric acid is shock- and heat-sensitive explosive; prepare only micro-scale amounts and keep wet"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "So với nitro hóa benzene (chỉ thế 1 nhóm –NO₂ ở 55–60 °C), phản ứng nitro hóa phenol thế cả 3 nhóm –NO₂ chứng minh:",
        "en": "Compared to benzene (mononitration), phenol readily forming trinitrophenol proves:"
      },
      "options": {
        "vi": [
          "HNO₃ chỉ phản ứng 3 lần với chất rắn",
          "Vòng thơm của phenol nhỏ hơn benzene",
          "Nhóm –OH hoạt hóa mạnh vòng thơm ưu tiên thế vào cả 3 vị trí ortho (2, 6) và para (4)",
          "H₂SO₄ đặc chuyển hóa phenol thành ethanol"
        ],
        "en": [
          "HNO₃ reacts 3× only with solids",
          "Phenol has a smaller ring",
          "The –OH group strongly activates the aromatic ring toward substitution at all three ortho/para sites (2, 4, 6)",
          "Conc. H₂SO₄ turns phenol into ethanol"
        ]
      },
      "ans": 2
    }
  ],
  "h11_b23_tollens_ch3cho": [
    {
      "q": {
        "vi": "Khi đun cách thủy nhẹ ống nghiệm chứa acetaldehyde (CH₃CHO) và thuốc thử Tollens [Ag(NH₃)₂]OH, hiện tượng quan sát được là:",
        "en": "Gently warming acetaldehyde (CH₃CHO) with Tollens reagent [Ag(NH₃)₂]OH in a water bath yields:"
      },
      "options": {
        "vi": [
          "Xuất hiện lớp kim loại bạc (Ag) sáng bóng bám đều lên mặt trong thành ống nghiệm (\"phản ứng tráng bạc\")",
          "Xuất hiện kết tủa đỏ gạch Cu₂O↓",
          "Dung dịch chuyển sang màu tím sẫm",
          "Sủi bọt khí màu vàng lục"
        ],
        "en": [
          "A shiny metallic silver (Ag) mirror coats the inner glass wall",
          "Brick-red Cu₂O↓ precipitate",
          "Dark violet solution",
          "Yellow-green gas"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học của phản ứng tráng bạc ethanal (CH₃CHO) là:",
        "en": "What is the balanced equation for the Tollens silver mirror reaction of ethanal (CH₃CHO)?"
      },
      "options": {
        "vi": [
          "CH₃CHO + [Ag(NH₃)₂]OH → CH₃COOH + Ag↓ + NH₃",
          "CH₃CHO + AgNO₃ → CH₃COOAg + HNO₃",
          "CH₃CHO + 2[Ag(NH₃)₂]OH —(t°)→ CH₃COONH₄ + 2Ag↓ + 3NH₃ + H₂O",
          "CH₃CHO + 4[Ag(NH₃)₂]OH → (NH₄)₂CO₃ + 4Ag↓"
        ],
        "en": [
          "CH₃CHO + [Ag(NH₃)₂]OH → CH₃COOH + Ag↓ + NH₃",
          "CH₃CHO + AgNO₃ → CH₃COOAg + HNO₃",
          "CH₃CHO + 2[Ag(NH₃)₂]OH —(heat)→ CH₃COONH₄ + 2Ag↓ + 3NH₃ + H₂O",
          "CH₃CHO + 4[Ag(NH₃)₂]OH → (NH₄)₂CO₃ + 4Ag↓"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Trong phản ứng tráng bạc trên, vai trò của CH₃CHO và [Ag(NH₃)₂]OH lần lượt là:",
        "en": "In this Tollens reaction, what are the roles of CH₃CHO and [Ag(NH₃)₂]OH?"
      },
      "options": {
        "vi": [
          "CH₃CHO là chất khử (bị oxi hóa thành muối ammonium acetate); Ag⁺ trong thuốc thử Tollens là chất oxi hóa (bị khử thành Ag)",
          "NH₃ bị khử thành N₂",
          "Không phải phản ứng oxi hóa – khử",
          "CH₃CHO là chất oxi hóa; Ag⁺ là chất khử"
        ],
        "en": [
          "CH₃CHO is the reducing agent (oxidized to ammonium acetate); Ag⁺ is the oxidizing agent (reduced to Ag)",
          "NH₃ reduces to N₂",
          "Non-redox reaction",
          "CH₃CHO is oxidizer; Ag⁺ is reducer"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phản ứng với thuốc thử Tollens dùng để phân biệt nhanh aldehyde (như CH₃CHO) với nhóm chất nào sau đây?",
        "en": "Tollens reagent readily distinguishes aldehydes (like CH₃CHO) from which compound class?"
      },
      "options": {
        "vi": [
          "Formic acid HCOOH",
          "Formaldehyde HCHO",
          "Glucose",
          "Ketone (như acetone CH₃COCH₃, không phản ứng tráng bạc)"
        ],
        "en": [
          "Formic acid HCOOH",
          "Formaldehyde HCHO",
          "Glucose",
          "Ketones (e.g., acetone CH₃COCH₃, which give no silver mirror)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Riêng đối với formaldehyde (HCHO), 1 mol HCHO tác dụng với lượng dư thuốc thử Tollens tạo ra tối đa bao nhiêu mol Ag?",
        "en": "Specifically for formaldehyde (HCHO), 1 mol HCHO with excess Tollens reagent yields at most how many moles of Ag?"
      },
      "options": {
        "vi": [
          "4 mol Ag (vì có 2 nguyên tử H liên kết với nhóm carbonyl bị oxi hóa hoàn toàn đến (NH₄)₂CO₃)",
          "2 mol Ag",
          "1 mol Ag",
          "6 mol Ag"
        ],
        "en": [
          "4 mol Ag (oxidizes completely to ammonium carbonate)",
          "2 mol Ag",
          "1 mol Ag",
          "6 mol Ag"
        ]
      },
      "ans": 0
    }
  ],
  "h11_b23_cu2o_ch3cho": [
    {
      "q": {
        "vi": "Cho CH₃CHO vào ống nghiệm chứa kết tủa Cu(OH)₂ mới tạo thành trong môi trường kiềm NaOH rồi đun nóng nhẹ trên đèn cồn, hiện tượng xảy ra là:",
        "en": "Heating CH₃CHO with freshly precipitated blue Cu(OH)₂ in alkaline NaOH produces:"
      },
      "options": {
        "vi": [
          "Kết tủa xanh lam Cu(OH)₂ chuyển dần sang KẾT TỦA MÀU ĐỎ GẠCH của copper(I) oxide (Cu₂O↓)",
          "Xuất hiện lớp gương bạc sáng",
          "Kết tủa xanh lam tan thành dung dịch xanh lam đậm ở 25 °C không cần đun",
          "Kết tủa chuyển sang màu trắng tinh khiết"
        ],
        "en": [
          "Blue Cu(OH)₂ turns into a BRICK-RED precipitate of copper(I) oxide (Cu₂O↓)",
          "Silver mirror forms",
          "Dissolves into deep blue at 25 °C without heat",
          "Turns pure white"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng giữa CH₃CHO và Cu(OH)₂ trong dung dịch NaOH đun nóng là:",
        "en": "What is the balanced equation for CH₃CHO + Cu(OH)₂/NaOH upon heating?"
      },
      "options": {
        "vi": [
          "CH₃CHO + Cu(OH)₂ → CH₃COOH + CuO + H₂O",
          "CH₃CHO + 2Cu(OH)₂ + NaOH —(t°)→ CH₃COONa + Cu₂O↓ + 3H₂O",
          "2CH₃CHO + Cu(OH)₂ → (CH₃COO)₂Cu + 2H₂",
          "CH₃CHO + 2Cu(OH)₂ → CH₃COOH + 2Cu↓ + 2H₂O"
        ],
        "en": [
          "CH₃CHO + Cu(OH)₂ → CH₃COOH + CuO + H₂O",
          "CH₃CHO + 2Cu(OH)₂ + NaOH —(heat)→ CH₃COONa + Cu₂O↓ + 3H₂O",
          "2CH₃CHO + Cu(OH)₂ → (CH₃COO)₂Cu + 2H₂",
          "CH₃CHO + 2Cu(OH)₂ → CH₃COOH + 2Cu↓ + 2H₂O"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Số oxi hóa của nguyên tố đồng (Cu) thay đổi thế nào trong phản ứng trên?",
        "en": "How does copper’s oxidation state change in this aldehyde test?"
      },
      "options": {
        "vi": [
          "Giảm từ +2 xuống 0 tạo kim loại Cu",
          "Không thay đổi (+2 giữ nguyên)",
          "Giảm từ +2 trong Cu(OH)₂ xuống +1 trong kết tủa đỏ gạch Cu₂O",
          "Tăng từ +1 lên +2"
        ],
        "en": [
          "Drops from +2 to 0",
          "Stays +2",
          "Decreases from +2 in Cu(OH)₂ to +1 in brick-red Cu₂O",
          "Increases from +1 to +2"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Tại sao khi pha Cu(OH)₂ cho phản ứng với aldehyde cần dùng DƯ dung dịch NaOH so với CuSO₄?",
        "en": "Why must NaOH be in EXCESS over CuSO₄ when preparing Cu(OH)₂ for the aldehyde test?"
      },
      "options": {
        "vi": [
          "Để kết tủa Cu(OH)₂ chuyển thành CuO đen ngay lập tức",
          "Để trung hòa hết CH₃CHO thành ethanol",
          "Để tạo ra khí SO₂",
          "Đảm bảo môi trường kiềm (OH⁻) cần thiết cho phản ứng oxi hóa aldehyde tạo muối carboxylate CH₃COONa và Cu₂O↓"
        ],
        "en": [
          "Immediately dehydrates Cu(OH)₂ to black CuO",
          "Reduces CH₃CHO to ethanol",
          "Generates SO₂ gas",
          "Supplies the alkaline (OH⁻) medium required to form CH₃COONa and brick-red Cu₂O↓"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nếu chỉ đun nóng kết tủa Cu(OH)₂ mà KHÔNG có mặt aldehyde (CH₃CHO), kết tủa sẽ chuyển thành chất rắn màu gì?",
        "en": "Heating Cu(OH)₂ WITHOUT any aldehyde converts it into what colored solid?"
      },
      "options": {
        "vi": [
          "Màu tím nhạt",
          "Màu đen của CuO (Cu(OH)₂ —(t°)→ CuO↓ + H₂O), KHÔNG tạo Cu₂O đỏ gạch",
          "Màu vàng đậm",
          "Màu đỏ gạch Cu₂O"
        ],
        "en": [
          "Pale violet",
          "Black CuO (Cu(OH)₂ → CuO↓ + H₂O), NOT brick-red Cu₂O",
          "Deep yellow",
          "Brick-red Cu₂O"
        ]
      },
      "ans": 1
    }
  ],
  "h11_b23_iodoform": [
    {
      "q": {
        "vi": "Khi cho dung dịch I₂ trong KI và dung dịch NaOH tác dụng với acetone (CH₃COCH₃) hoặc acetaldehyde (CH₃CHO), hiện tượng đặc trưng là:",
        "en": "Treating acetone (CH₃COCH₃) or acetaldehyde (CH₃CHO) with I₂/KI and NaOH produces:"
      },
      "options": {
        "vi": [
          "Dung dịch chuyển màu xanh tím như hồ tinh bột",
          "Sủi bọt khí màu nâu đỏ",
          "Tạo kết tủa đỏ gạch Cu₂O↓",
          "Xuất hiện KẾT TỦA MÀU VÀNG TƯƠI của iodoform (CHI₃↓) có mùi sát trùng đặc trưng"
        ],
        "en": [
          "Starch-like blue-violet",
          "Brown gas bubbles",
          "Brick-red Cu₂O↓",
          "Bright YELLOW precipitate of iodoform (CHI₃↓) with a distinct antiseptic odor"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Cấu trúc nhóm nguyên tử đặc trưng trong phân tử aldehyde/ketone cho phản ứng tạo kết tủa vàng iodoform là:",
        "en": "Which structural motif in carbonyl compounds gives a positive iodoform test?"
      },
      "options": {
        "vi": [
          "Mọi ketone kể cả pentan-3-one (C₂H₅COC₂H₅)",
          "Chỉ các carboxylic acid",
          "Nhóm methyl ketone / methyl carbonyl: CH₃–CO– (như CH₃CHO, CH₃COCH₃, CH₃COC₂H₅)",
          "Mọi aldehyde kể cả HCHO và C₂H₅CHO"
        ],
        "en": [
          "All ketones including pentan-3-one",
          "Only carboxylic acids",
          "Methyl carbonyl group CH₃–CO– (e.g., CH₃CHO, CH₃COCH₃, CH₃COC₂H₅)",
          "All aldehydes including HCHO and propanal"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Phương trình hóa học của phản ứng tạo iodoform từ acetone (CH₃COCH₃) là:",
        "en": "What is the balanced equation for the iodoform reaction of acetone?"
      },
      "options": {
        "vi": [
          "CH₃COCH₃ + I₂ + NaOH → CH₂ICOCH₃ + NaI + H₂O",
          "CH₃COCH₃ + 3I₂ → 3CHI₃ + O₂",
          "CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃↓ (vàng) + CH₃COONa + 3NaI + 3H₂O",
          "CH₃COCH₃ + 2I₂ → CHI₃ + CH₃COOH"
        ],
        "en": [
          "CH₃COCH₃ + I₂ + NaOH → CH₂ICOCH₃ + NaI + H₂O",
          "CH₃COCH₃ + 3I₂ → 3CHI₃ + O₂",
          "CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃↓ (yellow) + CH₃COONa + 3NaI + 3H₂O",
          "CH₃COCH₃ + 2I₂ → CHI₃ + CH₃COOH"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Trong hai chất propanal (CH₃CH₂CHO) và acetone (CH₃COCH₃), phản ứng iodoform cho kết tủa vàng với chất nào?",
        "en": "Between propanal (CH₃CH₂CHO) and acetone (CH₃COCH₃), which gives a yellow iodoform precipitate?"
      },
      "options": {
        "vi": [
          "Chỉ acetone (CH₃COCH₃) tạo kết tủa vàng CHI₃↓; propanal không có nhóm CH₃–CO– nên không tạo CHI₃",
          "Chỉ propanal",
          "Cả hai đều tạo kết tủa vàng",
          "Cả hai đều không phản ứng"
        ],
        "en": [
          "Only acetone (CH₃COCH₃) yields yellow CHI₃↓; propanal lacks a CH₃–CO– group",
          "Only propanal",
          "Both give yellow CHI₃↓",
          "Neither reacts"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Ngoài hợp chất carbonyl chứa CH₃–CO–, alcohol nào sau đây cũng cho phản ứng iodoform dương tính (vì bị I₂/OH⁻ oxi hóa thành CH₃–CO–)?",
        "en": "Which alcohol also gives a positive iodoform test (being oxidized to a CH₃–CO– group by I₂/OH⁻)?"
      },
      "options": {
        "vi": [
          "Propan-1-ol (CH₃CH₂CH₂OH)",
          "Phenol (C₆H₅OH)",
          "Methanol (CH₃OH)",
          "Ethanol (CH₃CH₂OH) và các alcohol bậc II có nhóm CH₃–CH(OH)– (như propan-2-ol)"
        ],
        "en": [
          "Propan-1-ol",
          "Phenol",
          "Methanol (CH₃OH)",
          "Ethanol (CH₃CH₂OH) and secondary alcohols with CH₃–CH(OH)– (e.g., propan-2-ol)"
        ]
      },
      "ans": 3
    }
  ],
  "h11_b24_carboxylic": [
    {
      "q": {
        "vi": "Trong thí nghiệm chứng minh tính acid của dung dịch CH₃COOH với quỳ tím, Mg/Zn và CaCO₃/Na₂CO₃, hiện tượng ở ống chứa Zn và ống chứa CaCO₃ giống nhau ở điểm nào?",
        "en": "Testing aqueous CH₃COOH with litmus, Zn, and CaCO₃, what do the Zn and CaCO₃ tubes have in common?"
      },
      "options": {
        "vi": [
          "Đều tạo kết tủa xanh lam",
          "Cả hai khí đều làm đục nước vôi trong",
          "Đều sủi bọt khí không màu (ống Zn giải phóng H₂↑; ống CaCO₃ giải phóng CO₂↑)",
          "Đều chỉ đổi màu dung dịch sang tím"
        ],
        "en": [
          "Both form blue precipitates",
          "Both gases cloud limewater",
          "Both evolve colorless gas bubbles (H₂↑ from Zn; CO₂↑ from CaCO₃)",
          "Both only turn purple"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Phương trình điện li thuận nghịch của acetic acid (acid yếu) trong nước là:",
        "en": "What is the reversible ionization equilibrium of weak acetic acid in water?"
      },
      "options": {
        "vi": [
          "CH₃COOH ⇌ CH₃COO⁻ + H⁺",
          "CH₃COOH → CH₃COO⁻ + H⁺ (hoàn toàn 100%)",
          "CH₃COOH ⇌ CH₃CO⁺ + OH⁻",
          "CH₃COOH + H₂O → C₂H₅OH + O₂"
        ],
        "en": [
          "CH₃COOH ⇌ CH₃COO⁻ + H⁺",
          "CH₃COOH → CH₃COO⁻ + H⁺ (100% complete)",
          "CH₃COOH ⇌ CH₃CO⁺ + OH⁻",
          "CH₃COOH + H₂O → C₂H₅OH + O₂"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "So sánh tính acid của các chất sau theo chiều TĂNG dần:",
        "en": "Order these compounds by INCREASING acid strength:"
      },
      "options": {
        "vi": [
          "HCl < CH₃COOH < C₆H₅OH < C₂H₅OH",
          "C₆H₅OH < C₂H₅OH < CH₃COOH < H₂CO₃",
          "CH₃COOH < H₂CO₃ < C₆H₅OH < C₂H₅OH",
          "C₂H₅OH < H₂O < C₆H₅OH < H₂CO₃ < CH₃COOH < HCl"
        ],
        "en": [
          "HCl < CH₃COOH < C₆H₅OH < C₂H₅OH",
          "C₆H₅OH < C₂H₅OH < CH₃COOH < H₂CO₃",
          "CH₃COOH < H₂CO₃ < C₆H₅OH < C₂H₅OH",
          "C₂H₅OH < H₂O < C₆H₅OH < H₂CO₃ < CH₃COOH < HCl"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nhờ phản ứng 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + H₂O + CO₂↑, giấm ăn thường được dùng trong gia đình để:",
        "en": "Thanks to 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + H₂O + CO₂↑, household vinegar is commonly used to:"
      },
      "options": {
        "vi": [
          "Tẩy lớp cặn vôi (CaCO₃, MgCO₃) bám trong ấm đun nước",
          "Tẩy trắng vải lụa bằng phản ứng oxi hóa mạnh",
          "Làm sạch vết dầu mỡ bằng xà phòng hóa lạnh",
          "Làm đông đặc dầu ăn thành bơ"
        ],
        "en": [
          "Descale limescale (CaCO₃/MgCO₃) inside electric kettles",
          "Bleach silk via strong oxidation",
          "Cold saponification of grease",
          "Solidify cooking oil into butter"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi cho dung dịch CH₃COOH tác dụng với dung dịch NaOH có nhỏ phenolphthalein màu hồng, hiện tượng xảy ra là:",
        "en": "Adding CH₃COOH to pink NaOH + phenolphthalein solution causes:"
      },
      "options": {
        "vi": [
          "Màu hồng chuyển sang đỏ thẫm",
          "Sủi bọt khí CO₂ mạnh",
          "Màu hồng nhạt dần rồi mất màu hoàn toàn do phản ứng trung hòa tạo CH₃COONa và H₂O",
          "Xuất hiện kết tủa trắng"
        ],
        "en": [
          "Turns crimson red",
          "Vigorous CO₂ fizzing",
          "Pink fades to colorless via neutralization forming CH₃COONa and H₂O",
          "White precipitate forms"
        ]
      },
      "ans": 2
    }
  ],
  "h11_b24_ester_ethyl_acetate": [
    {
      "q": {
        "vi": "Trong thí nghiệm điều chế ethyl acetate (CH₃COOC₂H₅) từ CH₃COOH và C₂H₅OH có H₂SO₄ đặc xúc tác, vì sao nên đun cách thủy (~65–75 °C) có đá bọt?",
        "en": "When preparing ethyl acetate from CH₃COOH + C₂H₅OH + conc. H₂SO₄, why heat in a ~65–75 °C water bath with boiling chips?"
      },
      "options": {
        "vi": [
          "Vì phản ứng chỉ xảy ra khi hỗn hợp đông đặc",
          "Để chuyển ethyl acetate thành nhựa rắn",
          "Vì H₂SO₄ đặc bay hơi ở 50 °C",
          "Giữ nhiệt độ đủ để phản ứng diễn ra nhanh, hạn chế bay hơi thất thoát chất hữu cơ và chống sôi giật cục"
        ],
        "en": [
          "Only reacts when frozen",
          "Polymerizes the ester",
          "Conc. H₂SO₄ boils at 50 °C",
          "Provides safe steady heat, limits volatile loss, and prevents bumping of hot acid"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Mùi và trạng thái vật lí đặc trưng của lớp ethyl acetate tách nổi lên trên dung dịch NaCl bão hòa là:",
        "en": "What are the physical appearance and odor of the floating ethyl acetate layer over saturated NaCl?"
      },
      "options": {
        "vi": [
          "Chất lỏng KHÔNG MÀU, trong suốt, nhẹ hơn nước và có mùi thơm dịu giống quả lê/dứa chín",
          "Chất lỏng màu xanh lam có mùi khai",
          "Khí màu nâu đỏ mùi hắc",
          "Chất rắn màu vàng đậm chìm đáy ống"
        ],
        "en": [
          "COLORLESS, clear liquid lighter than water with a pleasant sweet pear/fruity aroma",
          "Blue liquid with ammonia smell",
          "Pungent brown gas",
          "Heavy yellow solid at bottom"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Trong phản ứng ester hóa, nguyên tử oxygen của phân tử H₂O tách ra có nguồn gốc từ:",
        "en": "In Fischer esterification, the oxygen atom of the eliminated H₂O molecule originates from:"
      },
      "options": {
        "vi": [
          "Nhóm –OH của alcohol tách ra cùng H của gốc –CH₃",
          "Khí O₂ ngoài không khí",
          "Nhóm –OH của carboxylic acid (CH₃COOH) kết hợp với H trong nhóm –OH của alcohol (C₂H₅OH)",
          "H₂SO₄ đặc nhường nguyên tử oxygen"
        ],
        "en": [
          "Alcohol –OH + methyl H",
          "Ambient O₂",
          "The –OH group of the carboxylic acid (CH₃COOH) combining with H from the alcohol’s –OH",
          "Conc. H₂SO₄ oxygen"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Biện pháp nào KHÔNG làm tăng hiệu suất điều chế ethyl acetate trong phản ứng thuận nghịch CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O?",
        "en": "Which measure does NOT increase the equilibrium yield of ethyl acetate?"
      },
      "options": {
        "vi": [
          "Thêm nhiều nước cất vào hỗn hợp phản ứng ban đầu (làm cân bằng dịch chuyển theo chiều nghịch thủy phân ester!)",
          "Dùng dư một trong hai chất đầu (acid hoặc alcohol)",
          "Dùng H₂SO₄ đặc để hút nước sinh ra",
          "Chưng cất tách liên tục ethyl acetate ra khỏi hệ"
        ],
        "en": [
          "Adding extra distilled water initially (shifts equilibrium reverse toward hydrolysis!)",
          "Using an excess of acid or alcohol",
          "Using conc. H₂SO₄ to absorb water",
          "Continuously distilling off ethyl acetate"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Để làm sạch vết acid dư lẫn trong sản phẩm ester trước khi tách lớp, đôi khi người ta rửa bằng dung dịch nào?",
        "en": "Which mild alkaline wash can neutralize residual acetic acid without hydrolyzing the ester?"
      },
      "options": {
        "vi": [
          "Dung dịch HCl đặc",
          "Dung dịch AgNO₃",
          "Dung dịch NaOH đặc đun sôi",
          "Dung dịch NaHCO₃ bão hòa (tạo bọt CO₂ nhẹ và chuyển acid thành muối tan trong nước)"
        ],
        "en": [
          "Conc. HCl",
          "AgNO₃ solution",
          "Boiling conc. NaOH",
          "Saturated NaHCO₃ solution (neutralizes acid to water-soluble salt gently)"
        ]
      },
      "ans": 3
    }
  ],
  "h12_b1_ester_hydrolysis": [
    {
      "q": {
        "vi": "Trong thí nghiệm so sánh thủy phân ethyl acetate (CH₃COOC₂H₅) ở 2 ống nghiệm: ống 1 thêm H₂SO₄ 20%, ống 2 thêm NaOH 30%, rồi cùng đun cách thủy (~72 °C). Hiện tượng sau khi đun là:",
        "en": "Comparing ethyl acetate hydrolysis in tube 1 (20% H₂SO₄) vs tube 2 (30% NaOH) after water-bath heating (~72 °C):"
      },
      "options": {
        "vi": [
          "Ống 1 đồng nhất hoàn toàn; ống 2 tách 2 lớp",
          "Cả hai ống đều không xảy ra phản ứng",
          "Cả hai ống đều tạo kết tủa trắng dày đặc",
          "Ống 1 (acid): vẫn còn tách 2 lớp (phản ứng thuận nghịch, chưa hoàn toàn); Ống 2 (kiềm): chất lỏng trở nên ĐỒNG NHẤT 1 lớp (thủy phân một chiều hoàn toàn)"
        ],
        "en": [
          "Tube 1 homogeneous; tube 2 two layers",
          "Neither reacts",
          "Both form thick white precipitates",
          "Tube 1 (acid): still 2 layers (reversible, incomplete); Tube 2 (alkali): becomes 1 HOMOGENEOUS layer (irreversible, complete)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Tại sao phản ứng thủy phân ester trong môi trường kiềm (xà phòng hóa) xảy ra một chiều và hoàn toàn hơn trong môi trường acid?",
        "en": "Why does alkaline ester hydrolysis proceed irreversibly to completion unlike acid hydrolysis?"
      },
      "options": {
        "vi": [
          "Vì muối carboxylate (CH₃COONa) tạo thành không thể phản ứng ngược lại với alcohol (C₂H₅OH) để tái tạo ester",
          "Vì alcohol C₂H₅OH bay hơi hết ngay khi có NaOH",
          "Vì H₂SO₄ 20% phá hủy hoàn toàn ethyl acetate",
          "Vì NaOH có nhiệt độ sôi thấp hơn H₂SO₄"
        ],
        "en": [
          "The resulting carboxylate salt (CH₃COONa) cannot react back with ethanol to re-form ester",
          "Ethanol vanishes instantly in NaOH",
          "20% H₂SO₄ destroys ethyl acetate",
          "NaOH boils lower than H₂SO₄"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Hai phương trình phản ứng xảy ra ở ống 1 (H₂SO₄ 20%) và ống 2 (NaOH 30%) lần lượt là:",
        "en": "What are the reactions in tube 1 (20% H₂SO₄) and tube 2 (30% NaOH)?"
      },
      "options": {
        "vi": [
          "Cả hai ống đều tạo ra CH₃COOH và C₂H₅ONa",
          "Ống 1 tạo khí SO₂ và C₂H₄",
          "Ống 1: CH₃COOC₂H₅ + H₂O ⇌(H⁺, t°) CH₃COOH + C₂H₅OH ; Ống 2: CH₃COOC₂H₅ + NaOH —(t°)→ CH₃COONa + C₂H₅OH",
          "Ống 2 tạo khí CO₂ và H₂O"
        ],
        "en": [
          "Both form CH₃COOH and C₂H₅ONa",
          "Tube 1 yields SO₂ + C₂H₄",
          "Tube 1: CH₃COOC₂H₅ + H₂O ⇌ CH₃COOH + C₂H₅OH ; Tube 2: CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH",
          "Tube 2 yields CO₂ + H₂O"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao bài thí nghiệm Hóa 12 KNTT dùng nồng độ H₂SO₄ 20% và NaOH 30% thay vì H₂SO₄ đặc 98%?",
        "en": "Why use 20% H₂SO₄ and 30% NaOH rather than 98% conc. H₂SO₄ for ester hydrolysis?"
      },
      "options": {
        "vi": [
          "Cần có nước cho phản ứng thủy phân acid (H₂SO₄ đặc hút nước làm dịch chuyển theo chiều ester hóa và gây carbon hóa), còn NaOH 30% đảm bảo dư kiềm đủ nhanh",
          "Vì H₂SO₄ 20% có màu xanh dễ thấy",
          "Vì NaOH 30% là acid yếu",
          "Vì ester không tan trong H₂SO₄ đặc"
        ],
        "en": [
          "Water is a reactant in acid hydrolysis (98% H₂SO₄ dehydrates/chars), while 30% NaOH provides ample alkali for rapid complete hydrolysis",
          "20% H₂SO₄ is blue",
          "30% NaOH is a weak acid",
          "Ester is insoluble in conc. acid"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Trước khi đun nóng, cả hai ống nghiệm chứa ethyl acetate với H₂SO₄ 20% và NaOH 30% đều có hiện tượng chung nào?",
        "en": "Before heating, what common appearance do both tubes show?"
      },
      "options": {
        "vi": [
          "Đều đồng nhất 1 lớp ngay lập tức",
          "Đều chuyển sang màu tím sẫm",
          "Đều có kết tủa trắng nổi trên mặt",
          "Chất lỏng phân thành 2 lớp rõ rệt do ethyl acetate hầu như không tan và nhẹ hơn dung dịch nước"
        ],
        "en": [
          "Immediately homogeneous",
          "Dark violet color",
          "Floating white curds",
          "Two distinct layers because ethyl acetate is poorly soluble and less dense than aqueous solutions"
        ]
      },
      "ans": 3
    }
  ],
  "h12_b2_saponification": [
    {
      "q": {
        "vi": "Trong thí nghiệm xà phòng hóa chất béo (dầu thực vật + NaOH 40%) đúng chuẩn SGK Hóa 12 KNTT, hệ dụng cụ gia nhiệt chuẩn gồm:",
        "en": "Per Grade 12 KNTT, what is the standard heating setup for fat saponification (vegetable oil + 40% NaOH)?"
      },
      "options": {
        "vi": [
          "Nhiệt lượng kế cốc xốp",
          "Bát sứ đặt trên kiềng sắt có lưới tản nhiệt gốm đun nhẹ trên đèn cồn, khuấy liên tục bằng đũa thủy tinh",
          "Ống nghiệm nút cao su kín đun trực tiếp",
          "Phễu chiết bằng thủy tinh"
        ],
        "en": [
          "Foam calorimeter",
          "Porcelain evaporating dish on an iron tripod with ceramic wire gauze over a spirit lamp, stirred continuously with a glass rod",
          "Tightly stoppered test tube",
          "Separatory funnel"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Trong lúc đun sôi hỗn hợp dầu ăn + NaOH 40% trong bát sứ, vì sao thỉnh thoảng phải nhỏ thêm vài giọt nước cất?",
        "en": "Why add small portions of distilled water periodically while simmering oil + 40% NaOH in the dish?"
      },
      "options": {
        "vi": [
          "Để hòa tan dầu ăn ngay lập tức",
          "Để làm lạnh hỗn hợp xuống 0 °C",
          "Bù lượng nước bay hơi để giữ thể tích hỗn hợp không đổi, giúp phản ứng tiếp tục đều và tránh khét cháy xà phòng",
          "Để trung hòa hết NaOH"
        ],
        "en": [
          "Instantly dissolves oil",
          "Cools mixture to 0 °C",
          "Replenishes evaporated water so volume stays steady, reaction proceeds smoothly, and soap does not scorch",
          "Neutralizes all NaOH"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Sau khi phản ứng xà phòng hóa kết thúc (hỗn hợp đồng nhất sệt), ta rót thêm dung dịch NaCl bão hòa nóng vào bát sứ nhằm mục đích gì?",
        "en": "After saponification yields a thick homogeneous paste, why pour in warm saturated NaCl solution?"
      },
      "options": {
        "vi": [
          "Để tạo thêm dầu ăn mới",
          "Để làm đổi màu xà phòng sang xanh lam",
          "Để biến xà phòng thành glycerol",
          "Giảm độ tan của muối sodium của acid béo (xà phòng) và tăng khối lượng riêng lớp nước, làm lớp chất rắn trắng xà phòng nổi tách lên trên (\"tách muối\")"
        ],
        "en": [
          "Creates fresh oil",
          "Dyes soap blue",
          "Turns soap into glycerol",
          "Lowers soap solubility and raises brine density (salting-out), causing solid white soap curds to float cleanly to the top"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Hai sản phẩm chính của phản ứng xà phòng hóa chất béo (triglyceride) bằng dung dịch NaOH là:",
        "en": "What are the two main products of saponifying a triglyceride fat with NaOH?"
      },
      "options": {
        "vi": [
          "Muối sodium của acid béo (thành phần chính của xà phòng) và glycerol (C₃H₅(OH)₃)",
          "Đường glucose và muối ăn",
          "Xà phòng và ethylene glycol",
          "Acid béo tự do và ethanol"
        ],
        "en": [
          "Sodium salts of fatty acids (soap) and glycerol (C₃H₅(OH)₃)",
          "Glucose and NaCl",
          "Soap and ethylene glycol",
          "Free fatty acids and ethanol"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Nếu thay NaOH 40% bằng KOH 40% trong phản ứng xà phòng hóa chất béo, loại xà phòng thu được thường có đặc điểm là:",
        "en": "Replacing NaOH with KOH in fat saponification typically produces:"
      },
      "options": {
        "vi": [
          "Khí H₂ thoát ra mạnh",
          "Xà phòng mềm / xà phòng lỏng (muối potassium của acid béo)",
          "Xà phòng cứng hơn đá",
          "Không tạo được xà phòng"
        ],
        "en": [
          "Strong H₂ evolution",
          "Soft or liquid soap (potassium salts of fatty acids)",
          "Rock-hard soap",
          "No soap forms"
        ]
      },
      "ans": 1
    }
  ],
  "h12_b4_glucose_cuoh2": [
    {
      "q": {
        "vi": "Khi nhỏ dung dịch glucose vào kết tủa Cu(OH)₂ xanh lam mới điều chế ở nhiệt độ thường rồi lắc nhẹ, hiện tượng quan sát được là:",
        "en": "Adding glucose solution to fresh blue Cu(OH)₂ at room temperature and swirling gives:"
      },
      "options": {
        "vi": [
          "Kết tủa Cu(OH)₂ tan hết tạo dung dịch phức đồng(II) màu XANH LAM ĐẬM trong suốt",
          "Kết tủa không tan và chuyển thành màu đen",
          "Xuất hiện ngay kết tủa đỏ gạch Cu₂O↓ mà không cần đun",
          "Tạo lớp gương bạc trên thành ống"
        ],
        "en": [
          "Cu(OH)₂ dissolves completely into a clear DEEP ROYAL-BLUE copper(II) complex solution",
          "Turns black undissolved",
          "Immediate brick-red Cu₂O↓ without heat",
          "Silver mirror forms"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phản ứng hòa tan Cu(OH)₂ ở nhiệt độ thường tạo dung dịch xanh lam đậm chứng minh tính chất cấu tạo nào của glucose?",
        "en": "Dissolving Cu(OH)₂ cold into a deep blue solution proves which structural property of glucose?"
      },
      "options": {
        "vi": [
          "Phân tử glucose có nhóm carboxyl –COOH",
          "Tính chất của polyalcohol: phân tử glucose có nhiều nhóm –OH liền kề nhau",
          "Phân tử glucose có liên kết peptide",
          "Phân tử glucose có chứa vòng benzene"
        ],
        "en": [
          "Carboxyl –COOH group",
          "Polyol character: glucose possesses multiple adjacent (vicinal) –OH groups",
          "Peptide bonds",
          "Benzene ring"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Khi ĐUN NÓNG nhẹ ống nghiệm dung dịch xanh lam đậm (glucose + Cu(OH)₂/NaOH) trên đèn cồn, hiện tượng tiếp theo xảy ra là:",
        "en": "Gently HEATING the deep-blue glucose + Cu(OH)₂/NaOH solution causes:"
      },
      "options": {
        "vi": [
          "Dung dịch chuyển sang màu tím đậm",
          "Kết tủa xanh lam xuất hiện trở lại",
          "Xuất hiện kết tủa màu ĐỎ GẠCH của Cu₂O↓ (chứng tỏ tính khử của nhóm aldehyde –CHO)",
          "Dung dịch mất màu hoàn toàn không có kết tủa"
        ],
        "en": [
          "Turns dark violet",
          "Blue Cu(OH)₂ returns",
          "Brick-RED Cu₂O↓ precipitate forms (demonstrating the reducing aldehyde –CHO group)",
          "Turns clear with no precipitate"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Tỉ lệ mol glucose : Cu(OH)₂ khi tạo phức xanh lam đậm ở nhiệt độ thường là:",
        "en": "What is the glucose : Cu(OH)₂ molar ratio in forming the deep-blue room-temp complex?"
      },
      "options": {
        "vi": [
          "1 : 2",
          "1 : 4",
          "1 : 1",
          "2 : 1 (2C₆H₁₂O₆ + Cu(OH)₂ → (C₆H₁₁O₆)₂Cu + 2H₂O)"
        ],
        "en": [
          "1 : 2",
          "1 : 4",
          "1 : 1",
          "2 : 1 (2C₆H₁₂O₆ + Cu(OH)₂ → (C₆H₁₁O₆)₂Cu + 2H₂O)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Từ hai giai đoạn (lạnh → xanh lam đậm; đun nóng → đỏ gạch Cu₂O↓), có thể phân biệt glucose với glycerol bằng cách:",
        "en": "Using both cold and heated stages with Cu(OH)₂/NaOH, how do you distinguish glucose from glycerol?"
      },
      "options": {
        "vi": [
          "Chỉ glucose không phản ứng lúc lạnh",
          "Cả hai đều hòa tan Cu(OH)₂ thành xanh lam đậm lúc lạnh, nhưng khi đun nóng CHỈ glucose tạo kết tủa đỏ gạch Cu₂O↓",
          "Cả hai đều tạo kết tủa đỏ gạch khi đun nóng",
          "Chỉ glycerol tạo dung dịch xanh lam đậm"
        ],
        "en": [
          "Glucose stays unreactive cold",
          "Both give deep blue cold, but upon heating ONLY glucose forms brick-red Cu₂O↓",
          "Both form brick-red Cu₂O↓ hot",
          "Only glycerol gives deep blue"
        ]
      },
      "ans": 1
    }
  ],
  "h12_b4_glucose_aldehyde": [
    {
      "q": {
        "vi": "Trong chuỗi 3 thí nghiệm chứng minh tính aldehyde của glucose (Tollens, Cu(OH)₂/OH⁻ đun nóng, nước Br₂), khi thêm ống đối chứng FRUCTOSE với nước bromine màu vàng cam, kết quả là:",
        "en": "In the 3 aldehyde tests for glucose (Tollens, hot Cu(OH)₂, Br₂ water), how does the FRUCTOSE control behave with bromine water?"
      },
      "options": {
        "vi": [
          "Cả glucose và fructose đều làm mất màu nước bromine ngay lập tức",
          "Cả hai đều tạo kết tủa trắng với nước bromine",
          "Chỉ fructose làm mất màu nước bromine",
          "Glucose làm MẤT MÀU nước bromine (tạo gluconic acid); Fructose KHÔNG làm mất màu nước bromine!"
        ],
        "en": [
          "Both decolorize bromine water",
          "Both form white precipitate",
          "Only fructose decolorizes bromine water",
          "Glucose DECOLORIZES bromine water (forming gluconic acid); Fructose does NOT decolorize bromine water!"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Tại sao fructose vẫn phản ứng tráng bạc với thuốc thử Tollens và tạo Cu₂O đỏ gạch khi đun nóng với Cu(OH)₂/NaOH, dù không làm mất màu nước Br₂?",
        "en": "Why does fructose still give a positive Tollens and hot Cu(OH)₂ test even though it does not decolorize Br₂ water?"
      },
      "options": {
        "vi": [
          "Trong môi trường KIỀM (OH⁻), fructose chuyển hóa thuận nghịch thành glucose (đồng phân hóa), còn trong môi trường nước Br₂ có tính acid yếu sự chuyển hóa này không xảy ra",
          "Vì Ag⁺ oxi hóa trực tiếp nhóm –OH",
          "Vì nước Br₂ quá đặc không thấm qua fructose",
          "Vì fructose có 2 nhóm –CHO trong phân tử"
        ],
        "en": [
          "In ALKALINE medium (OH⁻), fructose isomerizes reversibly into glucose; this does not occur in mildly acidic bromine water",
          "Ag⁺ oxidizes –OH directly",
          "Br₂ water is too viscous",
          "Fructose has two –CHO groups"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Sản phẩm hữu cơ tạo thành khi glucose bị oxi hóa bởi nước bromine là:",
        "en": "What organic product forms when glucose is oxidized by bromine water?"
      },
      "options": {
        "vi": [
          "Acetic acid: CH₃COOH",
          "Gluconic acid: CH₂OH(CHOH)₄COOH",
          "Sorbitol: CH₂OH(CHOH)₄CH₂OH",
          "Ethanol: C₂H₅OH"
        ],
        "en": [
          "Acetic acid",
          "Gluconic acid: CH₂OH(CHOH)₄COOH",
          "Sorbitol",
          "Ethanol"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Thuốc thử tốt nhất để phân biệt trực tiếp dung dịch glucose và dung dịch fructose là:",
        "en": "Which single reagent best distinguishes aqueous glucose from aqueous fructose?"
      },
      "options": {
        "vi": [
          "Cu(OH)₂ ở nhiệt độ thường",
          "Thuốc thử Tollens [Ag(NH₃)₂]OH",
          "Nước bromine (Br₂) — glucose làm mất màu, fructose không làm mất màu",
          "Giấy quỳ tím"
        ],
        "en": [
          "Cold Cu(OH)₂",
          "Tollens reagent",
          "Bromine water (Br₂) — decolorized by glucose, unchanged by fructose",
          "Purple litmus paper"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Phương trình phản ứng giữa glucose và nước bromine là:",
        "en": "What is the balanced equation between glucose and bromine water?"
      },
      "options": {
        "vi": [
          "C₆H₁₂O₆ + 3Br₂ → C₆H₉Br₃O₆ + 3HBr",
          "C₆H₁₂O₆ + 6Br₂ → 6CO₂ + 12HBr",
          "C₆H₁₂O₆ + Br₂ → C₆H₁₂O₆Br₂",
          "HOCH₂(CHOH)₄CHO + Br₂ + H₂O → HOCH₂(CHOH)₄COOH + 2HBr"
        ],
        "en": [
          "C₆H₁₂O₆ + 3Br₂ → C₆H₉Br₃O₆ + 3HBr",
          "C₆H₁₂O₆ + 6Br₂ → 6CO₂ + 12HBr",
          "C₆H₁₂O₆ + Br₂ → C₆H₁₂O₆Br₂",
          "HOCH₂(CHOH)₄CHO + Br₂ + H₂O → HOCH₂(CHOH)₄COOH + 2HBr"
        ]
      },
      "ans": 3
    }
  ],
  "h12_b5_saccharose_cuoh2": [
    {
      "q": {
        "vi": "Cho dung dịch saccharose (đường mía, C₁₂H₂₂O₁₁) vào ống nghiệm chứa kết tủa Cu(OH)₂ xanh lam ở nhiệt độ thường rồi lắc đều, hiện tượng là:",
        "en": "Adding aqueous sucrose (saccharose) to fresh blue Cu(OH)₂ at room temperature and swirling gives:"
      },
      "options": {
        "vi": [
          "Kết tủa không tan chút nào",
          "Dung dịch chuyển màu tím biuret",
          "Xuất hiện kết tủa đỏ gạch Cu₂O↓ ngay lập tức",
          "Kết tủa Cu(OH)₂ tan hết tạo dung dịch phức đồng(II) màu XANH LAM ĐẬM trong suốt"
        ],
        "en": [
          "Precipitate stays completely undissolved",
          "Biuret violet color",
          "Immediate brick-red Cu₂O↓",
          "Cu(OH)₂ dissolves into a clear DEEP ROYAL-BLUE copper(II) complex solution"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Khi ĐUN NÓNG dung dịch xanh lam đậm thu được từ saccharose + Cu(OH)₂/NaOH trong chậu nước nóng (~75 °C), hiện tượng khác biệt so với glucose là:",
        "en": "When HEATING the deep-blue sucrose + Cu(OH)₂/NaOH solution in a hot bath (~75 °C), how does it differ from glucose?"
      },
      "options": {
        "vi": [
          "KHÔNG xuất hiện kết tủa đỏ gạch Cu₂O↓ (vì phân tử saccharose không còn nhóm –OH hemiacetal tự do để mở vòng tạo nhóm –CHO)",
          "Tạo lớp gương bạc trên thành ống",
          "Chuyển sang màu xanh lá",
          "Tạo kết tủa đỏ gạch Cu₂O↓ nhiều gấp đôi glucose"
        ],
        "en": [
          "NO brick-red Cu₂O↓ precipitate forms (sucrose lacks a free hemiacetal –OH to open into –CHO)",
          "Silver mirror forms",
          "Turns bright green",
          "Twice as much Cu₂O↓ forms"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Cấu tạo phân tử saccharose gồm hai đơn vị monosaccharide nào liên kết với nhau qua liên kết α-1,2-glycoside?",
        "en": "Sucrose consists of which two monosaccharide units joined via an α-1,2-glycosidic bond?"
      },
      "options": {
        "vi": [
          "1 đơn vị glucose và 1 đơn vị galactose",
          "1 đơn vị α-glucose và 1 đơn vị β-fructose",
          "2 đơn vị α-glucose",
          "2 đơn vị β-fructose"
        ],
        "en": [
          "1 glucose and 1 galactose",
          "1 α-glucose unit and 1 β-fructose unit",
          "2 α-glucose units",
          "2 β-fructose units"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Nếu đun sôi dung dịch saccharose với vài giọt H₂SO₄ loãng, để nguội, trung hòa kiềm bằng NaHCO₃ rồi đun nóng với Cu(OH)₂/NaOH sẽ thấy:",
        "en": "If sucrose is first hydrolyzed with dilute H₂SO₄, neutralized with NaHCO₃, and then heated with Cu(OH)₂/NaOH, you observe:"
      },
      "options": {
        "vi": [
          "Xuất hiện kết tủa màu xanh tím",
          "Vẫn không có kết tủa đỏ gạch",
          "Xuất hiện kết tủa đỏ gạch Cu₂O↓ vì thủy phân saccharose sinh ra hỗn hợp glucose và fructose",
          "Sủi bọt khí H₂ mạnh"
        ],
        "en": [
          "Blue-violet precipitate",
          "Still no Cu₂O↓",
          "Brick-red Cu₂O↓ precipitates because acid hydrolysis produces reducing glucose and fructose",
          "Strong H₂ bubbles"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Để phân biệt 3 dung dịch không màu: ethanol, glucose và saccharose, chỉ cần dùng duy nhất thuốc thử nào (kết hợp đun nóng)?",
        "en": "Which single reagent (with optional heating) distinguishes ethanol, glucose, and sucrose?"
      },
      "options": {
        "vi": [
          "Giấy quỳ tím",
          "Dung dịch HCl loãng",
          "Dung dịch NaCl bão hòa",
          "Cu(OH)₂ trong môi trường kiềm NaOH (ethanol không tan; saccharose tan xanh lam đậm kể cả khi đun; glucose tan xanh lam rồi đun nóng ra đỏ gạch Cu₂O↓)"
        ],
        "en": [
          "Litmus paper",
          "Dilute HCl",
          "Saturated NaCl",
          "Cu(OH)₂/NaOH (ethanol: no dissolve; sucrose: deep blue cold & hot; glucose: deep blue cold, brick-red Cu₂O↓ hot)"
        ]
      },
      "ans": 3
    }
  ],
  "h12_b6_starch_hydro_cu2o": [
    {
      "q": {
        "vi": "Trong thí nghiệm thủy phân hồ tinh bột 1% bằng H₂SO₄ loãng rồi thử bằng Cu(OH)₂/OH⁻ đun nóng, trình tự thao tác chuẩn SGK Hóa 12 KNTT là:",
        "en": "In Grade 12 KNTT starch hydrolysis followed by hot Cu(OH)₂ testing, what is the exact procedure order?"
      },
      "options": {
        "vi": [
          "Đun cách thủy (tinh bột + H₂SO₄ loãng) → Làm nguội → Trung hòa hoàn toàn acid bằng NaHCO₃ (hoặc NaOH) đến kiềm nhẹ → Thêm Cu(OH)₂ rồi đun nóng tạo Cu₂O↓ đỏ gạch",
          "Đun tinh bột với NaOH đặc rồi thêm HCl",
          "Nhỏ trực tiếp CuSO₄ vào tinh bột không cần acid hay kiềm",
          "Cho ngay Cu(OH)₂ vào cùng H₂SO₄ loãng rồi đun một lần"
        ],
        "en": [
          "Heat starch + dilute H₂SO₄ → Cool → Neutralize acid completely with NaHCO₃/NaOH → Add Cu(OH)₂ and heat for brick-red Cu₂O↓",
          "Boil starch with NaOH then add HCl",
          "Add CuSO₄ directly to starch",
          "Add Cu(OH)₂ and H₂SO₄ together at once"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Dấu hiệu thực hành nhận biết quá trình trung hòa H₂SO₄ dư bằng bột NaHCO₃ đã hoàn tất là:",
        "en": "What practical sign indicates complete neutralization of residual H₂SO₄ with solid NaHCO₃?"
      },
      "options": {
        "vi": [
          "Dung dịch chuyển sang màu tím sẫm",
          "Sủi bọt khí CO₂ ngày càng mạnh hơn",
          "Xuất hiện kết tủa màu đen",
          "Không còn sủi bọt khí CO₂ khi thêm thêm một chút NaHCO₃ (và giấy pH/quỳ chuyển sang vùng trung tính/kiềm nhẹ)"
        ],
        "en": [
          "Solution turns dark violet",
          "CO₂ fizzing intensifies",
          "Black precipitate appears",
          "CO₂ effervescence ceases upon adding a pinch more NaHCO₃ (pH reaches neutral/mildly basic)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Để kiểm tra xem tinh bột trong ống nghiệm đã bị thủy phân HẾT hay chưa sau khi đun cách thủy, ta lấy 1 giọt mẫu thử nhỏ vào:",
        "en": "To verify whether starch hydrolysis has reached completion, test a cooled drop with:"
      },
      "options": {
        "vi": [
          "Giấy quỳ tím khô",
          "Dung dịch NaCl bão hòa",
          "Dung dịch iodine (I₂/KI): nếu không còn xuất hiện màu xanh tím thì tinh bột đã thủy phân hoàn toàn",
          "Dung dịch BaCl₂"
        ],
        "en": [
          "Dry litmus paper",
          "Saturated NaCl",
          "Iodine solution (I₂/KI): absence of blue-violet confirms complete hydrolysis",
          "BaCl₂ solution"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Nếu bỏ qua bước trung hòa NaHCO₃ mà cho ngay kết tủa Cu(OH)₂ vào dịch thủy phân còn H₂SO₄, điều gì sẽ xảy ra?",
        "en": "What happens if you skip NaHCO₃ neutralization and add Cu(OH)₂ directly to the acidic hydrolysate?"
      },
      "options": {
        "vi": [
          "Tinh bột kết tủa trở lại",
          "H₂SO₄ hòa tan Cu(OH)₂ thành dung dịch CuSO₄ xanh loãng (Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O), thí nghiệm thất bại không tạo Cu₂O↓ đỏ gạch",
          "Kết tủa Cu₂O đỏ gạch tạo ra nhiều hơn",
          "Tạo lớp gương bạc sáng bóng"
        ],
        "en": [
          "Starch precipitates back",
          "H₂SO₄ dissolves Cu(OH)₂ into pale-blue CuSO₄, causing the Cu₂O↓ test to fail",
          "More brick-red Cu₂O forms",
          "Silver mirror forms"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Sản phẩm monosaccharide duy nhất thu được khi thủy phân hoàn toàn tinh bột là:",
        "en": "What sole monosaccharide results from complete starch hydrolysis?"
      },
      "options": {
        "vi": [
          "Glucose (α-glucose, C₆H₁₂O₆)",
          "Ribose",
          "Galactose",
          "Fructose"
        ],
        "en": [
          "Glucose (α-glucose, C₆H₁₂O₆)",
          "Ribose",
          "Galactose",
          "Fructose"
        ]
      },
      "ans": 0
    }
  ],
  "h12_b6_starch_i2": [
    {
      "q": {
        "vi": "Thành phần cấu tạo nào của tinh bột tạo phức bọc màu xanh tím đậm với phân tử iodine (I₂)?",
        "en": "Which structural component of starch forms the intense blue-violet inclusion complex with I₂?"
      },
      "options": {
        "vi": [
          "Cellulose (mạch thẳng cứng)",
          "Glucose tự do",
          "Amylose (mạch không phân nhánh cuộn xoắn lò xo)",
          "Saccharose"
        ],
        "en": [
          "Cellulose (rigid linear chain)",
          "Free glucose",
          "Amylose (unbranched helical chain)",
          "Sucrose"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Khi đun nóng ống nghiệm phức hồ tinh bột – I₂ (~65–75 °C) rồi làm lạnh trong chậu nước đá, diễn biến màu sắc đúng là:",
        "en": "Heating the blue-violet starch–I₂ tube (~65–75 °C) and then chilling in an ice bath produces:"
      },
      "options": {
        "vi": [
          "Đun nóng: màu xanh tím nhạt dần đến mất màu; Làm lạnh: màu xanh tím phục hồi rõ nét trở lại",
          "Đun nóng: màu đậm hơn; Làm lạnh: mất màu hoàn toàn",
          "Màu xanh tím cố định không phụ thuộc nhiệt độ",
          "Đun nóng tạo kết tủa đỏ gạch"
        ],
        "en": [
          "Heating: fades to colorless; Cooling: deep blue-violet returns reversibly",
          "Heating darkens; cooling fades",
          "Color never depends on temperature",
          "Heating gives brick-red precipitate"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "So sánh hiện tượng khi nhỏ dung dịch I₂ vào ống chứa hồ tinh bột 1% và ống chứa bông gòn (cellulose) trong nước:",
        "en": "Comparing aqueous I₂ added to 1% starch paste vs cotton (cellulose) in water:"
      },
      "options": {
        "vi": [
          "Chỉ sợi bông cellulose chuyển xanh tím",
          "Cả hai đều tạo kết tủa trắng",
          "Cả hai đều chuyển xanh tím giống hệt nhau",
          "Hồ tinh bột chuyển xanh tím đậm; sợi bông cellulose KHÔNG tạo màu xanh tím đặc trưng"
        ],
        "en": [
          "Only cotton turns blue-violet",
          "Both form white precipitates",
          "Both turn identical blue-violet",
          "Starch paste turns deep blue-violet; cotton cellulose does NOT form the blue-violet complex"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vì sao trong phòng thí nghiệm, iodine thường được pha dưới dạng dung dịch I₂ trong KI (nước iodine) thay vì hòa tan I₂ trong nước nguyên chất?",
        "en": "Why is lab iodine prepared as I₂ in aqueous KI rather than I₂ in pure water?"
      },
      "options": {
        "vi": [
          "Nước nguyên chất làm cháy I₂",
          "KI đổi màu I₂ sang xanh lam trước khi thử",
          "I₂ rất ít tan trong nước nguyên chất, nhưng tan tốt trong dung dịch KI nhờ tạo ion phức triiodide I₃⁻ (I₂ + I⁻ ⇌ I₃⁻)",
          "KI biến I₂ thành kết tủa rắn"
        ],
        "en": [
          "Water ignites I₂",
          "KI turns I₂ blue",
          "I₂ is barely soluble in pure water but dissolves well in KI via triiodide complexation (I₂ + I⁻ ⇌ I₃⁻)",
          "KI precipitates I₂"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Ứng dụng quan trọng của chỉ thị hồ tinh bột trong phân tích hóa học là:",
        "en": "What is a major analytical use of starch indicator?"
      },
      "options": {
        "vi": [
          "Đo trực tiếp giá trị pH từ 1 đến 14",
          "Xúc tác tổng hợp ester",
          "Phát hiện điểm tương đương cực nhạy trong các phép chuẩn độ oxi hóa – khử liên quan đến iodine (I₂)",
          "Nhận biết riêng ion Na⁺"
        ],
        "en": [
          "Direct pH 1–14 measurement",
          "Esterification catalyst",
          "Ultra-sensitive endpoint indicator in redox iodometric titrations",
          "Detecting Na⁺ ions"
        ]
      },
      "ans": 2
    }
  ],
  "h12_b6_cellulose_hydro": [
    {
      "q": {
        "vi": "Trong thí nghiệm thủy phân cellulose (bông gòn) chuẩn SGK Hóa 12 KNTT, phải dùng dung dịch H₂SO₄ nồng độ bao nhiêu để hòa tan và thủy phân cellulose mà KHÔNG làm cháy đen (than hóa) bông?",
        "en": "In Grade 12 KNTT cellulose hydrolysis, what H₂SO₄ concentration dissolves and hydrolyzes cotton WITHOUT charring it black?"
      },
      "options": {
        "vi": [
          "Dung dịch NaOH 40%",
          "H₂SO₄ 70% (khuấy kỹ cho tan tạo dịch sệt rồi đun cách thủy), khác với H₂SO₄ đặc 98% gây than hóa ngay",
          "H₂SO₄ loãng 1% ở 25 °C",
          "H₂SO₄ đặc 98% đun sôi trực tiếp"
        ],
        "en": [
          "40% NaOH",
          "70% H₂SO₄ (stirred to dissolve then water-bath heated), whereas 98% conc. H₂SO₄ chars cotton black",
          "1% H₂SO₄ at 25 °C",
          "Boiling 98% conc. H₂SO₄"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Nếu nhầm lẫn dùng H₂SO₄ đặc 98% nhỏ lên bông gòn (cellulose) thì hiện tượng gì xảy ra thay vì thủy phân sạch?",
        "en": "What happens if you mistakenly use 98% conc. H₂SO₄ on cotton instead of 70% H₂SO₄?"
      },
      "options": {
        "vi": [
          "Bông gòn chuyển thành tinh thể trắng",
          "Bông gòn tạo kết tủa đỏ gạch ngay lập tức",
          "Bông gòn bị háo nước than hóa chuyển sang màu đen nhanh chóng thay vì tạo dịch thủy phân trong để thử glucose",
          "Không có hiện tượng gì"
        ],
        "en": [
          "White crystals form",
          "Immediate brick-red precipitate",
          "Cotton rapidly dehydrates and chars black instead of forming a clean hydrolysate",
          "No change"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Sau khi đun cách thủy dịch cellulose trong H₂SO₄ 70% để tạo glucose, hai bước kế tiếp bắt buộc để thu được kết tủa đỏ gạch Cu₂O↓ là:",
        "en": "After heating cellulose in 70% H₂SO₄ to form glucose, what two steps are mandatory to get brick-red Cu₂O↓?"
      },
      "options": {
        "vi": [
          "Thêm trực tiếp CuSO₄ vào H₂SO₄ 70% đang nóng",
          "Đổ thêm nước đá rồi nhỏ dung dịch I₂",
          "Lọc bỏ dung dịch và đốt phần cặn bông",
          "Làm nguội, trung hòa hết acid dư bằng NaHCO₃ (hoặc NaOH) đến môi trường kiềm, rồi mới thêm Cu(OH)₂ và đun nóng"
        ],
        "en": [
          "Add CuSO₄ straight into hot 70% H₂SO₄",
          "Add ice water and iodine",
          "Burn the solid residue",
          "Cool and neutralize excess acid with NaHCO₃/NaOH to alkaline pH, then add Cu(OH)₂ and heat"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Sản phẩm cuối cùng của phản ứng thủy phân hoàn toàn cellulose (C₆H₁₀O₅)_n là:",
        "en": "Complete hydrolysis of cellulose (C₆H₁₀O₅)_n yields:"
      },
      "options": {
        "vi": [
          "Glucose (β-glucose, C₆H₁₂O₆)",
          "Glycerol",
          "Saccharose",
          "Fructose"
        ],
        "en": [
          "Glucose (β-glucose, C₆H₁₂O₆)",
          "Glycerol",
          "Sucrose",
          "Fructose"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vì sao cellulose khó bị thủy phân hơn tinh bột (cần H₂SO₄ 70% thay vì acid rất loãng)?",
        "en": "Why is cellulose harder to hydrolyze than starch (requiring 70% H₂SO₄)?"
      },
      "options": {
        "vi": [
          "Vì cellulose là hợp chất vô cơ",
          "Các mạch β-glucose thẳng xếp khít nhau tạo mạng liên kết hydrogen liên phân tử rất bền vững thành bó sợi không tan trong nước",
          "Vì cellulose không có liên kết glycoside",
          "Vì cellulose có khối lượng phân tử nhỏ hơn glucose"
        ],
        "en": [
          "Cellulose is inorganic",
          "Linear β-glucose chains pack tightly via extensive intermolecular hydrogen bonds into insoluble crystalline fibers",
          "Cellulose lacks glycosidic bonds",
          "Cellulose is lighter than glucose"
        ]
      },
      "ans": 1
    }
  ],
  "h12_b6_nitrocellulose": [
    {
      "q": {
        "vi": "Hỗn hợp acid dùng để điều chế cellulose trinitrate từ bông (cellulose) trong thí nghiệm Hóa 12 KNTT là:",
        "en": "Which acid mixture converts cotton (cellulose) into nitrocellulose in Grade 12 KNTT?"
      },
      "options": {
        "vi": [
          "HNO₃ đặc và H₂SO₄ đặc (đun cách thủy nhẹ ~60–70 °C)",
          "HNO₃ loãng 5% và nước cất",
          "HCl đặc và NaOH",
          "CH₃COOH và H₂O"
        ],
        "en": [
          "Conc. HNO₃ and conc. H₂SO₄ (gentle water bath ~60–70 °C)",
          "5% HNO₃ and water",
          "Conc. HCl and NaOH",
          "CH₃COOH and water"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Mỗi mắt xích glucose [C₆H₇O₂(OH)₃] trong cellulose có bao nhiêu nhóm –OH tự do có thể tham gia phản ứng ester hóa với HNO₃ đặc?",
        "en": "How many free –OH groups per glucose unit [C₆H₇O₂(OH)₃] in cellulose can be esterified by HNO₃?"
      },
      "options": {
        "vi": [
          "5 nhóm –OH",
          "3 nhóm –OH (tạo tối đa cellulose trinitrate [C₆H₇O₂(ONO₂)₃]_n)",
          "1 nhóm –OH",
          "2 nhóm –OH"
        ],
        "en": [
          "5 –OH groups",
          "3 –OH groups (up to cellulose trinitrate [C₆H₇O₂(ONO₂)₃]_n)",
          "1 –OH group",
          "2 –OH groups"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Sau khi lấy nhúm bông đã phản ứng ra khỏi hỗn hợp acid đặc, bước xử lí bắt buộc trước khi thử tính cháy trên bát sứ là:",
        "en": "After removing the nitrated cotton from the mixed acids, what steps are mandatory before ignition testing?"
      },
      "options": {
        "vi": [
          "Rửa sạch hoàn toàn acid dư bằng nước lạnh (và NaHCO₃ loãng), ép thấm khô trên giấy lọc rồi mới đốt một mẩu RẤT NHỎ trên bát sứ",
          "Nén thật chặt trong ống nghiệm có nút kín rồi đốt",
          "Sấy khô trực tiếp trên ngọn lửa đèn cồn",
          "Đốt ngay khi bông còn ướt đẫm hỗn hợp H₂SO₄/HNO₃ đặc"
        ],
        "en": [
          "Wash thoroughly free of acid in cold water (and dilute NaHCO₃), blot dry on filter paper, then ignite only a TINY tuft in an open dish",
          "Pack tightly in a stoppered tube",
          "Dry directly over a spirit lamp flame",
          "Ignite while soaked in mixed acids"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "So với sợi bông thường (cellulose), đặc điểm cháy của cellulose nitrate khô là:",
        "en": "Compared to untreated cotton, how does dry nitrocellulose burn?"
      },
      "options": {
        "vi": [
          "Cháy rất chậm và để lại nhiều tro đen",
          "Hoàn toàn không bắt cháy",
          "Tỏa mùi khét như tóc cháy",
          "Bùng cháy cực nhanh gần như tức thời với ngọn lửa vàng sáng, hầu như không để lại khói hay tro đen (\"thuốc súng không khói\")"
        ],
        "en": [
          "Burns slowly leaving thick black ash",
          "Non-flammable",
          "Smells like burnt hair",
          "Flashes almost instantaneously with a bright yellow flame, leaving virtually no smoke or ash (smokeless powder)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phương trình hóa học biểu diễn phản ứng tạo cellulose trinitrate là:",
        "en": "Which equation correctly represents cellulose trinitrate synthesis?"
      },
      "options": {
        "vi": [
          "[C₆H₇O₂(OH)₃]_n + 3nHNO₃ —(H₂SO₄ đặc, t°)→ [C₆H₇O₂(ONO₂)₃]_n + 3nH₂O",
          "C₆H₁₀O₅ + 3HNO₃ → C₆H₇N₃O₁₁ + 3H₂",
          "[C₆H₇O₂(OH)₃]_n + nHNO₃ → [C₆H₇O₂(NO₂)₃]_n + nH₂O",
          "[C₆H₁₀O₅]_n + nHNO₃ → nC₆H₁₂O₆"
        ],
        "en": [
          "[C₆H₇O₂(OH)₃]_n + 3nHNO₃ —(conc. H₂SO₄, heat)→ [C₆H₇O₂(ONO₂)₃]_n + 3nH₂O",
          "C₆H₁₀O₅ + 3HNO₃ → C₆H₇N₃O₁₁ + 3H₂",
          "[C₆H₇O₂(OH)₃]_n + nHNO₃ → [C₆H₇O₂(NO₂)₃]_n + nH₂O",
          "[C₆H₁₀O₅]_n + nHNO₃ → nC₆H₁₂O₆"
        ]
      },
      "ans": 0
    }
  ],
  "h12_b6_schweizer": [
    {
      "q": {
        "vi": "Nước Schweizer (thuốc thử đặc biệt hòa tan được cellulose) được pha chế bằng cách hòa tan kết tủa Cu(OH)₂ trong dung dịch nào?",
        "en": "Schweizer’s reagent (which uniquely dissolves cellulose) is prepared by dissolving Cu(OH)₂ in which solution?"
      },
      "options": {
        "vi": [
          "Dung dịch NaCl bão hòa",
          "Dung dịch HCl đặc",
          "Dung dịch NH₃ đặc (tạo phức [Cu(NH₃)₄](OH)₂ màu xanh lam thẫm)",
          "Ethanol 90°"
        ],
        "en": [
          "Saturated NaCl",
          "Conc. HCl",
          "Concentrated aqueous NH₃ (forming deep blue-indigo [Cu(NH₃)₄](OH)₂)",
          "90% ethanol"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Khi cho mẩu bông gòn (cellulose) vào nước Schweizer rồi khuấy đều bằng đũa thủy tinh, hiện tượng quan sát được là:",
        "en": "Stirring cotton (cellulose) in Schweizer’s reagent produces:"
      },
      "options": {
        "vi": [
          "Bông gòn hoàn toàn không thay đổi",
          "Sợi bông cellulose tan dần tạo thành dung dịch phức màu xanh lam thẫm sánh đặc, đồng nhất",
          "Bông gòn chuyển thành than đen ngay lập tức",
          "Sủi bọt khí H₂ mạnh"
        ],
        "en": [
          "No change at all",
          "Cotton fibers gradually dissolve into a viscous, homogeneous deep-blue complex solution",
          "Cotton chars black instantly",
          "Vigorous H₂ bubbles"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Công thức hóa học của phức chất đồng(II) trong nước Schweizer là:",
        "en": "What is the chemical formula of the copper(II) complex in Schweizer’s reagent?"
      },
      "options": {
        "vi": [
          "[Cu(NH₃)₄](OH)₂",
          "[Cu(H₂O)₆]SO₄",
          "Cu(OH)₂",
          "[Ag(NH₃)₂]OH"
        ],
        "en": [
          "[Cu(NH₃)₄](OH)₂",
          "[Cu(H₂O)₆]SO₄",
          "Cu(OH)₂",
          "[Ag(NH₃)₂]OH"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Nếu bơm dung dịch cellulose trong nước Schweizer qua lỗ nhỏ vào bể dung dịch acid loãng (như H₂SO₄ loãng), hiện tượng gì xảy ra (nguyên lí sản xuất tơ đồng–ammonia)?",
        "en": "Extruding cellulose–Schweizer solution into dilute acid (the cuprammonium rayon process) causes:"
      },
      "options": {
        "vi": [
          "Cellulose phân hủy ngay thành khí CO₂",
          "Tạo ra thuốc súng không khói",
          "Sợi bông biến thành kim loại đồng",
          "Phức đồng–ammonia bị phá hủy, cellulose tái sinh kết tủa ngay thành sợi tơ nhân tạo mảnh và bóng"
        ],
        "en": [
          "Cellulose decomposes to CO₂",
          "Forms smokeless powder",
          "Turns into copper metal",
          "The copper-ammonia complex breaks down and pure cellulose regenerates as fine glossy rayon fibers"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Cellulose KHÔNG tan trong nước, ethanol, ether hay benzene, nhưng tan trong nước Schweizer vì:",
        "en": "Cellulose is insoluble in water and common organic solvents yet dissolves in Schweizer’s reagent because:"
      },
      "options": {
        "vi": [
          "NH₃ đốt cháy cellulose thành khí",
          "Nước Schweizer đun sôi ở 300 °C",
          "Phức [Cu(NH₃)₄]²⁺ tạo liên kết phối trí với các nhóm –OH của cellulose, phá vỡ mạng liên kết hydrogen liên phân tử giữa các mạch",
          "Cellulose có tính acid mạnh hơn H₂SO₄"
        ],
        "en": [
          "NH₃ burns cellulose",
          "Schweizer boils at 300 °C",
          "[Cu(NH₃)₄]²⁺ coordinates with cellulose –OH groups, disrupting the inter-chain hydrogen-bond network",
          "Cellulose is stronger than H₂SO₄"
        ]
      },
      "ans": 2
    }
  ],
  "h12_b8_methylamine": [
    {
      "q": {
        "vi": "Trong chuỗi thí nghiệm tính chất của dung dịch methylamine (CH₃NH₂), khi thử với giấy quỳ tím (hoặc phenolphthalein), hiện tượng là:",
        "en": "Testing aqueous methylamine (CH₃NH₂) with purple litmus (or phenolphthalein) shows:"
      },
      "options": {
        "vi": [
          "Quỳ tím hóa đỏ; phenolphthalein không màu",
          "Quỳ tím chuyển màu XANH; phenolphthalein chuyển màu HỒNG (chứng tỏ tính base yếu của alkylamine)",
          "Xuất hiện kết tủa trắng",
          "Cả hai chỉ thị đều không đổi màu"
        ],
        "en": [
          "Litmus turns red; phenolphthalein clear",
          "Litmus turns BLUE; phenolphthalein turns PINK (weak base character of alkylamines)",
          "White precipitate forms",
          "Neither changes color"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Khi nhỏ từ từ đến DƯ dung dịch methylamine vào dung dịch CuSO₄ (hoặc FeCl₃), hiện tượng đặc trưng ở ống CuSO₄ là:",
        "en": "Adding aqueous methylamine dropwise to EXCESS into CuSO₄ solution produces:"
      },
      "options": {
        "vi": [
          "Ban đầu xuất hiện kết tủa xanh lam nhạt Cu(OH)₂↓, sau đó kết tủa TAN DẦN khi CH₃NH₂ dư tạo dung dịch phức màu XANH LAM THẪM [Cu(CH₃NH₂)₄]²⁺",
          "Kết tủa đỏ gạch Cu₂O↓",
          "Kết tủa nâu đỏ không tan",
          "Sủi bọt khí H₂ mạnh"
        ],
        "en": [
          "Pale-blue Cu(OH)₂↓ forms first, then DISSOLVES in excess CH₃NH₂ into a DEEP ROYAL-BLUE complex [Cu(CH₃NH₂)₄]²⁺",
          "Brick-red Cu₂O↓",
          "Insoluble reddish-brown precipitate",
          "Strong H₂ bubbles"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi đưa đũa thủy tinh nhúng HCl đặc lại gần miệng ống nghiệm chứa dung dịch CH₃NH₂ (hoặc nhỏ HCl vào CH₃NH₂), hiện tượng xảy ra là:",
        "en": "Bringing a rod dipped in conc. HCl near aqueous CH₃NH₂ vapor produces:"
      },
      "options": {
        "vi": [
          "Xuất hiện khí màu nâu đỏ",
          "Dung dịch chuyển sang màu tím",
          "Không có hiện tượng gì",
          "Xuất hiện đám KHÓI TRẮNG dày đặc gồm các hạt tinh thể muối methylammonium chloride (CH₃NH₃Cl)"
        ],
        "en": [
          "Brown fumes",
          "Turns violet",
          "No reaction",
          "Dense WHITE SMOKE of fine methylammonium chloride (CH₃NH₃Cl) salt crystals"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nhỏ dung dịch CH₃NH₂ vào ống nghiệm chứa dung dịch FeCl₃ sẽ xuất hiện kết tủa màu gì (và có tan trong CH₃NH₂ dư không)?",
        "en": "Adding CH₃NH₂ to aqueous FeCl₃ gives what precipitate (and does it redissolve in excess CH₃NH₂)?"
      },
      "options": {
        "vi": [
          "Kết tủa màu NÂU ĐỎ của Fe(OH)₃↓ và KHÔNG tan trong CH₃NH₂ dư",
          "Không tạo kết tủa",
          "Kết tủa vàng đậm",
          "Kết tủa trắng xanh tan hết trong dư"
        ],
        "en": [
          "REDDISH-BROWN Fe(OH)₃↓ precipitate that does NOT dissolve in excess CH₃NH₂",
          "No precipitate",
          "Deep yellow precipitate",
          "Pale-green precipitate that redissolves"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "So sánh lực base của methylamine (CH₃NH₂), ammonia (NH₃) và aniline (C₆H₅NH₂) theo chiều GIẢM dần:",
        "en": "Arrange methylamine (CH₃NH₂), ammonia (NH₃), and aniline (C₆H₅NH₂) by DECREASING basicity:"
      },
      "options": {
        "vi": [
          "Cả ba có lực base bằng nhau",
          "CH₃NH₂ > NH₃ > C₆H₅NH₂ (nhóm –CH₃ đẩy electron làm tăng tính base; vòng –C₆H₅ hút electron làm giảm tính base)",
          "C₆H₅NH₂ > NH₃ > CH₃NH₂",
          "NH₃ > CH₃NH₂ > C₆H₅NH₂"
        ],
        "en": [
          "All three have equal basicity",
          "CH₃NH₂ > NH₃ > C₆H₅NH₂ (methyl donates electrons raising basicity; phenyl withdraws electrons lowering it)",
          "C₆H₅NH₂ > NH₃ > CH₃NH₂",
          "NH₃ > CH₃NH₂ > C₆H₅NH₂"
        ]
      },
      "ans": 1
    }
  ],
  "h12_b8_aniline_br2": [
    {
      "q": {
        "vi": "Khi nhỏ vài giọt nước bromine (Br₂) màu vàng cam vào ống nghiệm chứa dung dịch aniline (C₆H₅NH₂), hiện tượng đặc trưng là:",
        "en": "Adding orange-amber bromine water to aqueous aniline (C₆H₅NH₂) produces:"
      },
      "options": {
        "vi": [
          "Dung dịch tách 2 lớp không phản ứng",
          "Nước bromine mất màu ngay lập tức và xuất hiện KẾT TỦA TRẮNG của 2,4,6-tribromoaniline",
          "Sủi bọt khí màu vàng lục",
          "Tạo dung dịch xanh lam đậm"
        ],
        "en": [
          "Two unreactive layers",
          "Bromine water decolorizes immediately with a WHITE precipitate of 2,4,6-tribromoaniline",
          "Yellow-green gas",
          "Deep blue solution"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng giữa aniline và nước bromine dư là:",
        "en": "What is the balanced equation for aniline reacting with excess bromine water?"
      },
      "options": {
        "vi": [
          "C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ (trắng) + 3HBr",
          "C₆H₅NH₂ + 3Br₂ → C₆H₅NBr₆",
          "C₆H₅NH₂ + Br₂ → C₆H₄BrNH₂ + HBr",
          "C₆H₅NH₂ + 2Br₂ → C₆H₃Br₂NH₂ + 2HBr"
        ],
        "en": [
          "C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ (white) + 3HBr",
          "C₆H₅NH₂ + 3Br₂ → C₆H₅NBr₆",
          "C₆H₅NH₂ + Br₂ → C₆H₄BrNH₂ + HBr",
          "C₆H₅NH₂ + 2Br₂ → C₆H₃Br₂NH₂ + 2HBr"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi thử dung dịch aniline (C₆H₅NH₂) bằng giấy quỳ tím, màu giấy quỳ thay đổi thế nào?",
        "en": "How does purple litmus paper respond to aqueous aniline (C₆H₅NH₂)?"
      },
      "options": {
        "vi": [
          "Chuyển sang màu xanh đậm như NaOH",
          "Chuyển sang màu đỏ tươi",
          "Bị tẩy trắng hoàn toàn",
          "KHÔNG đổi màu (vì tính base của aniline quá yếu do cặp electron tự do trên N liên hợp vào vòng benzene)"
        ],
        "en": [
          "Turns dark blue like NaOH",
          "Turns bright red",
          "Bleaches white",
          "NO color change (aniline is too weak a base because nitrogen’s lone pair delocalizes into the benzene ring)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nhỏ dung dịch HCl vào hỗn hợp aniline ít tan trong nước (vẩn đục) rồi lắc nhẹ sẽ thấy hiện tượng gì?",
        "en": "Adding HCl to cloudy aqueous aniline and swirling causes:"
      },
      "options": {
        "vi": [
          "Aniline tan hết thành dung dịch trong suốt do tạo muối phenylammonium chloride (C₆H₅NH₃Cl) tan tốt trong nước",
          "Không thay đổi độ đục",
          "Sủi bọt khí H₂ mạnh",
          "Aniline tạo kết tủa đen dày đặc hơn"
        ],
        "en": [
          "Aniline dissolves into a clear solution by forming water-soluble phenylammonium chloride (C₆H₅NH₃Cl)",
          "Remains cloudy",
          "Strong H₂ fizzing",
          "Forms thick black precipitate"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Ảnh hưởng tương hỗ giữa nhóm –NH₂ và vòng benzene trong phân tử aniline thể hiện đồng thời qua hai bằng chứng nào?",
        "en": "Which two facts demonstrate the mutual electronic interaction between –NH₂ and the phenyl ring in aniline?"
      },
      "options": {
        "vi": [
          "Làm xanh mạnh quỳ tím và không phản ứng với Br₂",
          "Tính base yếu hơn NH₃ (không làm xanh quỳ) VÀ phản ứng thế Br₂ vào vòng thơm xảy ra cực dễ ở 3 vị trí 2, 4, 6",
          "Có tính acid mạnh hơn HCl",
          "Tan vô hạn trong nước và cháy không khói"
        ],
        "en": [
          "Strong blue litmus and unreactive to Br₂",
          "Weaker base than NH₃ (no litmus change) AND rapid trisubstitution with Br₂ at positions 2, 4, 6",
          "Stronger acid than HCl",
          "Infinitely water-soluble"
        ]
      },
      "ans": 1
    }
  ],
  "h12_b9_biuret": [
    {
      "q": {
        "vi": "Cho dung dịch lòng trắng trứng (albumin/peptide) vào ống nghiệm chứa kết tủa Cu(OH)₂ xanh lam trong môi trường kiềm NaOH rồi lắc đều. Hiện tượng đặc trưng của phản ứng màu biuret là:",
        "en": "Mixing egg white (protein/polypeptide) with blue Cu(OH)₂ in alkaline NaOH produces the classic biuret test result:"
      },
      "options": {
        "vi": [
          "Xuất hiện kết tủa đỏ gạch Cu₂O↓",
          "Tạo kết tủa màu vàng tươi",
          "Kết tủa Cu(OH)₂ tan tạo dung dịch phức màu TÍM đặc trưng",
          "Dung dịch chuyển màu xanh lam đậm giống glycerol"
        ],
        "en": [
          "Brick-red Cu₂O↓",
          "Bright yellow precipitate",
          "Cu(OH)₂ dissolves into a signature VIOLET-PURPLE complex solution",
          "Deep blue like glycerol"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Điều kiện cấu tạo tối thiểu để một phân tử peptide cho phản ứng màu biuret (tạo màu tím với Cu(OH)₂/OH⁻) là:",
        "en": "What is the minimum structural requirement for a peptide to give a positive violet biuret test?"
      },
      "options": {
        "vi": [
          "Mọi dipeptide (chỉ có 1 liên kết peptide, như Gly-Ala)",
          "Chỉ cần có nhóm –OH liền kề",
          "Chỉ cần 1 phân tử amino acid tự do (như glycine)",
          "Có từ 2 liên kết peptide trở lên (tức từ TRIPEPTIDE trở lên, ví dụ Gly-Ala-Val hoặc protein)"
        ],
        "en": [
          "Any dipeptide (1 peptide bond)",
          "Adjacent –OH groups",
          "A single free amino acid (glycine)",
          "At least 2 peptide bonds (TRIPEPTIDE or longer, e.g., Gly-Ala-Val or proteins)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Trong bốn chất: Glycine, Gly-Ala, Gly-Ala-Val và Albumin, những chất KHÔNG cho phản ứng màu biuret là:",
        "en": "Among Glycine, Gly-Ala, Gly-Ala-Val, and Albumin, which do NOT give a violet biuret reaction?"
      },
      "options": {
        "vi": [
          "Glycine (amino acid) và Gly-Ala (dipeptide, chỉ có 1 liên kết peptide)",
          "Chỉ có Albumin",
          "Gly-Ala-Val và Albumin",
          "Tất cả 4 chất đều cho màu tím biuret"
        ],
        "en": [
          "Glycine (amino acid) and Gly-Ala (dipeptide, only 1 peptide bond)",
          "Only Albumin",
          "Gly-Ala-Val and Albumin",
          "All four give violet"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Cần pha Cu(OH)₂ cho phản ứng biuret bằng cách nào để màu tím lên rõ nét nhất?",
        "en": "How should Cu(OH)₂ be prepared so the violet biuret color appears most clearly?"
      },
      "options": {
        "vi": [
          "Đổ thật nhiều CuSO₄ đặc và rất ít NaOH",
          "Lấy vài giọt CuSO₄ loãng + dư dung dịch NaOH (tạo lượng nhỏ Cu(OH)₂ vừa đủ, tránh dư quá nhiều CuSO₄ xanh làm lẫn màu tím)",
          "Đun sôi Cu(OH)₂ thành CuO đen trước",
          "Thay NaOH bằng H₂SO₄ loãng"
        ],
        "en": [
          "Large excess of conc. CuSO₄",
          "A few drops of dilute CuSO₄ with excess NaOH (too much blue Cu(OH)₂ masks the violet tint)",
          "Boil Cu(OH)₂ to black CuO first",
          "Use dilute H₂SO₄ instead of NaOH"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Phản ứng màu biuret dùng để phân biệt nhanh cặp dung dịch không màu nào sau đây?",
        "en": "The biuret test cleanly distinguishes which pair of colorless aqueous solutions?"
      },
      "options": {
        "vi": [
          "Glucose và Saccharose ở nhiệt độ thường",
          "NaCl và KCl",
          "Lòng trắng trứng (màu tím) và Glucose / Glycerol (màu xanh lam đậm) ở nhiệt độ thường",
          "Glycine và Alanine"
        ],
        "en": [
          "Glucose vs Sucrose cold",
          "NaCl vs KCl",
          "Egg white (violet) vs Glucose/Glycerol (deep blue) at room temperature",
          "Glycine vs Alanine"
        ]
      },
      "ans": 2
    }
  ],
  "h12_b10_protein_hno3": [
    {
      "q": {
        "vi": "Khi nhỏ vài giọt dung dịch HNO₃ đặc vào ống nghiệm chứa dung dịch lòng trắng trứng (albumin), hiện tượng đặc trưng xảy ra là:",
        "en": "Adding a few drops of conc. HNO₃ to aqueous egg white (albumin) produces:"
      },
      "options": {
        "vi": [
          "Lòng trắng trứng tan trong suốt hơn",
          "Xuất hiện kết tủa đông tụ chuyển sang màu VÀNG TƯƠI (phản ứng màu xanthoproteic)",
          "Dung dịch chuyển sang màu tím sẫm trong suốt",
          "Xuất hiện lớp gương bạc"
        ],
        "en": [
          "Egg white turns clearer",
          "Coagulated precipitate turning BRIGHT YELLOW (xanthoproteic reaction)",
          "Clear dark violet solution",
          "Silver mirror"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Nguyên nhân hóa học tạo nên màu vàng đặc trưng khi protein tác dụng với HNO₃ đặc là:",
        "en": "What causes the characteristic yellow color when proteins react with conc. HNO₃?"
      },
      "options": {
        "vi": [
          "Do màu sẵn có của lòng trắng trứng",
          "HNO₃ oxi hóa nước thành O₂",
          "Phản ứng nitro hóa các vòng thơm benzene có trong một số gốc amino acid (như tyrosine, phenylalanine, tryptophan) tạo hợp chất nitro màu vàng",
          "Do tạo kết tủa AgI màu vàng"
        ],
        "en": [
          "Natural color of egg white",
          "Water oxidizes to O₂",
          "Nitration of aromatic benzene rings in amino acid residues (tyrosine, phenylalanine, tryptophan) forming yellow nitro compounds",
          "Forms yellow AgI"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Trong bài thực hành về sự đông tụ protein, những tác nhân nào gây đông tụ không thuận nghịch lòng trắng trứng?",
        "en": "In the protein coagulation lab, which agents cause irreversible coagulation of egg white?"
      },
      "options": {
        "vi": [
          "Pha thêm nước cất ở 25 °C",
          "Chiếu ánh sáng đèn pin thông thường",
          "Để yên trong bóng tối ở 20 °C",
          "Đun nóng (nhiệt độ), acid mạnh (HCl, HNO₃), kiềm mạnh hoặc muối kim loại nặng / ethanol"
        ],
        "en": [
          "Diluting with 25 °C distilled water",
          "Ordinary flashlight beam",
          "Standing in the dark at 20 °C",
          "Heat, strong acids (HCl, HNO₃), strong alkalis, heavy-metal salts, or ethanol"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Tại sao khi bị dính vài giọt HNO₃ đặc lên da tay trong phòng thí nghiệm, vết da đó thường chuyển sang màu vàng?",
        "en": "Why does accidental skin contact with conc. HNO₃ leave a yellow stain?"
      },
      "options": {
        "vi": [
          "Vì protein keratin ở biểu bì da có chứa các gốc amino acid vòng thơm bị HNO₃ đặc nitro hóa (phản ứng xanthoproteic)",
          "Vì tạo muối NaNO₃ vàng",
          "Vì da người chứa tinh bột",
          "Vì HNO₃ có màu vàng đậm như nghệ"
        ],
        "en": [
          "Keratin protein in skin contains aromatic amino acids nitrated by conc. HNO₃ (xanthoproteic reaction)",
          "Forms yellow NaNO₃",
          "Skin contains starch",
          "HNO₃ is dyed yellow"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Sự đông tụ protein bởi nhiệt, acid hay muối kim loại nặng thực chất là quá trình gì?",
        "en": "Protein coagulation by heat, acids, or heavy-metal salts is fundamentally:"
      },
      "options": {
        "vi": [
          "Sự hòa tan hoàn toàn tạo dung dịch điện li mạnh",
          "Sự biến tính làm phá vỡ cấu trúc không gian bậc cao (bậc II, III, IV) của phân tử protein khiến chúng vón cục không tan",
          "Sự thủy phân hoàn toàn thành CO₂ và NH₃ ngay lập tức",
          "Sự chuyển hóa protein thành tinh bột"
        ],
        "en": [
          "Complete dissociation into ions",
          "Denaturation disrupting higher-order 3D structure (secondary/tertiary/quaternary), causing insoluble aggregation",
          "Instant breakdown to CO₂ and NH₃",
          "Conversion into starch"
        ]
      },
      "ans": 1
    }
  ],
  "h12_b15_lemon_cell": [
    {
      "q": {
        "vi": "Trong pin Galvani Zn–Cu (Pin Daniell gồm cốc ZnSO₄ cắm thanh Zn, cốc CuSO₄ cắm thanh Cu nối bằng cầu muối KCl), cực âm (anode) và cực dương (cathode) lần lượt là:",
        "en": "In a Zn–Cu Daniell cell (Zn in ZnSO₄, Cu in CuSO₄ linked by a KCl salt bridge), identify anode (−) and cathode (+):"
      },
      "options": {
        "vi": [
          "Cực âm (anode): thanh Zn (xảy ra quá trình oxi hóa Zn → Zn²⁺ + 2e); Cực dương (cathode): thanh Cu (quá trình khử Cu²⁺ + 2e → Cu)",
          "Cả hai thanh đều là cực âm",
          "Cực âm: thanh Cu; Cực dương: thanh Zn",
          "Cầu muối KCl là cực dương"
        ],
        "en": [
          "Anode (−): Zn strip (oxidation Zn → Zn²⁺ + 2e); Cathode (+): Cu strip (reduction Cu²⁺ + 2e → Cu)",
          "Both strips are negative",
          "Anode: Cu; Cathode: Zn",
          "KCl salt bridge is cathode"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Điều gì xảy ra với số chỉ vôn kế của Pin Daniell ngay khi RÚT CẦU MUỐI KCl ra khỏi hai cốc dung dịch?",
        "en": "What happens to the Daniell cell voltmeter reading the moment you REMOVE the KCl salt bridge?"
      },
      "options": {
        "vi": [
          "Điện áp tăng vọt gấp đôi lên 2,20 V",
          "Số chỉ vôn kế tụt ngay về 0,00 V vì mạch điện bị hở (không còn cầu ion trung hòa điện tích giữa hai bán pin)",
          "Đèn LED sáng chói hơn",
          "Vôn kế vẫn giữ nguyên +1,10 V không đổi"
        ],
        "en": [
          "Voltage doubles to 2.20 V",
          "Voltage drops immediately to 0.00 V because the circuit opens and ion charge balance stops",
          "LED glows brighter",
          "Stays at +1.10 V"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Cho E°(Zn²⁺/Zn) = −0,76 V và E°(Cu²⁺/Cu) = +0,34 V. Sức điện động chuẩn của pin Galvani Zn–Cu là:",
        "en": "Given E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V, what is the standard EMF of the Zn–Cu Daniell cell?"
      },
      "options": {
        "vi": [
          "−1,10 V",
          "0,76 V",
          "E°_pin = E°(+) − E°(−) = +0,34 − (−0,76) = +1,10 V",
          "0,42 V"
        ],
        "en": [
          "−1.10 V",
          "0.76 V",
          "E°_cell = E°(+) − E°(−) = +0.34 − (−0.76) = +1.10 V",
          "0.42 V"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Trong pin chanh (cắm thanh Zn và thanh Cu vào quả chanh chứa citric acid), để làm sáng đèn LED đỏ (cần ~1,8 V) ta phải làm thế nào?",
        "en": "In a lemon cell (Zn and Cu in citric acid, ~0.95 V per lemon), how do you light a ~1.8 V red LED?"
      },
      "options": {
        "vi": [
          "Cắt đôi 1 quả chanh dùng riêng nửa quả",
          "Ngâm quả chanh trong dầu hỏa",
          "Đổi hai thanh thành cùng kim loại Cu–Cu",
          "Mắc NỐI TIẾP ít nhất 2 quả chanh (Zn quả 1 nối Cu quả 2) để cộng điện áp lên ~1,9 V"
        ],
        "en": [
          "Use half a lemon",
          "Soak lemon in mineral oil",
          "Use two Cu electrodes",
          "Connect at least 2 lemons in SERIES (Zn of lemon 1 to Cu of lemon 2) to sum voltage to ~1.9 V"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Nếu đảo ngược hai đầu dây kẹp cá sấu nối vào vôn kế số của pin Daniell, số chỉ vôn kế sẽ thay đổi thế nào?",
        "en": "Reversing the alligator leads to the digital voltmeter on a Daniell cell changes the reading to:"
      },
      "options": {
        "vi": [
          "Làm nóng chảy thanh đồng",
          "Hiển thị giá trị âm (−1,10 V), vẫn giữ nguyên độ lớn 1,10 V",
          "Tăng lên +2,20 V",
          "Tụt về 0,00 V"
        ],
        "en": [
          "Melts the copper strip",
          "Shows negative (−1.10 V) with the same magnitude 1.10 V",
          "Rises to +2.20 V",
          "Drops to 0.00 V"
        ]
      },
      "ans": 1
    }
  ],
  "h12_b16_elec_cuso4": [
    {
      "q": {
        "vi": "Khi điện phân dung dịch CuSO₄ màu xanh lam bằng 2 điện cực trơ (than chì/graphite) với nguồn DC, hiện tượng xảy ra tại cực âm (cathode) và cực dương (anode) là:",
        "en": "Electrolyzing blue aqueous CuSO₄ with inert graphite electrodes using DC produces what at cathode (−) and anode (+)?"
      },
      "options": {
        "vi": [
          "Cả hai cực đều bám đồng đỏ",
          "Anode (+) thoát khí Cl₂ vàng lục",
          "Cathode (−): sủi bọt H₂; Anode (+): bám đồng đỏ",
          "Cathode (−): lớp đồng (Cu) màu đỏ nâu bám lên điện cực; Anode (+): sủi bọt khí không màu O₂↑; màu xanh dung dịch nhạt dần"
        ],
        "en": [
          "Cu deposits on both electrodes",
          "Anode evolves yellow-green Cl₂",
          "Cathode: H₂ bubbles; Anode: Cu deposits",
          "Cathode (−): reddish-brown Cu metal deposits; Anode (+): colorless O₂↑ bubbles; blue solution fades"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phương trình hóa học tổng quát của quá trình điện phân dung dịch CuSO₄ với điện cực trơ là:",
        "en": "What is the overall balanced equation for electrolyzing aqueous CuSO₄ with inert electrodes?"
      },
      "options": {
        "vi": [
          "2CuSO₄ + 2H₂O —(đpdd)→ 2Cu↓ + O₂↑ + 2H₂SO₄",
          "CuSO₄ —(đpdd)→ Cu + SO₂ + O₂",
          "2CuSO₄ + 2H₂O → 2Cu(OH)₂ + 2SO₂ + O₂",
          "CuSO₄ + H₂O → CuO + H₂ + SO₄"
        ],
        "en": [
          "2CuSO₄ + 2H₂O —(DC)→ 2Cu↓ + O₂↑ + 2H₂SO₄",
          "CuSO₄ → Cu + SO₂ + O₂",
          "2CuSO₄ + 2H₂O → 2Cu(OH)₂ + 2SO₂ + O₂",
          "CuSO₄ + H₂O → CuO + H₂ + SO₄"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Trong quá trình điện phân dung dịch CuSO₄ (điện cực trơ), giá trị pH của dung dịch thay đổi theo chiều nào?",
        "en": "During inert-electrode electrolysis of aqueous CuSO₄, how does solution pH change?"
      },
      "options": {
        "vi": [
          "pH TĂNG mạnh lên trên 12",
          "pH tăng rồi giữ nguyên",
          "pH GIẢM dần (từ ~4,5 xuống vùng acid mạnh ~1,5) vì nước bị oxi hóa ở anode sinh thêm ion H⁺ (tạo H₂SO₄)",
          "pH giữ nguyên đúng 7,00"
        ],
        "en": [
          "pH rises above 12",
          "pH rises then levels",
          "pH DECREASES (toward ~1.5) because water oxidation at the anode produces H⁺ ions (forming H₂SO₄)",
          "pH stays 7.00"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Bán phản ứng xảy ra tại cực dương (anode) bằng than chì khi điện phân dung dịch CuSO₄ là:",
        "en": "What half-reaction occurs at the graphite anode (+) during CuSO₄ electrolysis?"
      },
      "options": {
        "vi": [
          "2H₂O → O₂↑ + 4H⁺ + 4e (ion SO₄²⁻ không bị điện phân)",
          "Cu²⁺ + 2e → Cu",
          "SO₄²⁻ → SO₂ + O₂ + 2e",
          "2H⁺ + 2e → H₂↑"
        ],
        "en": [
          "2H₂O → O₂↑ + 4H⁺ + 4e (SO₄²⁻ is not oxidized)",
          "Cu²⁺ + 2e → Cu",
          "SO₄²⁻ → SO₂ + O₂ + 2e",
          "2H⁺ + 2e → H₂↑"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Sau khi toàn bộ ion Cu²⁺ đã bị khử hết thành Cu bám cực âm, nếu vẫn tiếp tục điện phân sẽ xảy ra quá trình gì?",
        "en": "Once all Cu²⁺ has plated out on the cathode, continuing electrolysis results in:"
      },
      "options": {
        "vi": [
          "Lớp đồng vừa bám tan ngược vào nước",
          "Sinh ra khí SO₂",
          "Bình điện phân tự tắt nguồn",
          "Điện phân nước (tại cathode bắt đầu thoát khí H₂↑, anode vẫn thoát khí O₂↑)"
        ],
        "en": [
          "Plated copper redissolves",
          "SO₂ gas forms",
          "Power cuts off automatically",
          "Water electrolysis (H₂↑ now evolves at the cathode while O₂↑ continues at the anode)"
        ]
      },
      "ans": 3
    }
  ],
  "h12_b16_elec_nacl": [
    {
      "q": {
        "vi": "Khi điện phân dung dịch NaCl bão hòa bằng 2 điện cực than chì CÓ MÀNG NGĂN xốp, tỉ lệ thể tích khí thoát ra ở cực âm (H₂) : cực dương (Cl₂) là:",
        "en": "Electrolyzing saturated aqueous NaCl with graphite electrodes WITH a porous diaphragm yields what cathode (H₂) : anode (Cl₂) gas volume ratio?"
      },
      "options": {
        "vi": [
          "2 : 1 (như điện phân nước)",
          "1 : 1 (theo 2NaCl + 2H₂O —(đpdd, cmn)→ 2NaOH + H₂↑ + Cl₂↑)",
          "3 : 1",
          "1 : 2"
        ],
        "en": [
          "2 : 1 (like water electrolysis)",
          "1 : 1 (from 2NaCl + 2H₂O → 2NaOH + H₂↑ + Cl₂↑)",
          "3 : 1",
          "1 : 2"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Tại khu vực cực âm (cathode) khi điện phân dung dịch NaCl có thêm vài giọt phenolphthalein, hiện tượng xảy ra là:",
        "en": "At the cathode (−) during NaCl electrolysis with phenolphthalein present, you observe:"
      },
      "options": {
        "vi": [
          "Sủi bọt khí không màu H₂↑ và dung dịch quanh cực âm chuyển sang màu HỒNG CÁNH SEN (do 2H₂O + 2e → H₂↑ + 2OH⁻)",
          "Mất màu hoàn toàn thành không màu",
          "Bám kim loại Na trắng sáng trên điện cực",
          "Dung dịch chuyển màu vàng lục"
        ],
        "en": [
          "Colorless H₂↑ bubbles and the cathode zone turns MAGENTA-PINK (2H₂O + 2e → H₂↑ + 2OH⁻)",
          "Turns colorless",
          "Metallic Na coats the cathode",
          "Turns yellow-green"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Nếu TẮT (bỏ) MÀNG NGĂN xốp khi điện phân dung dịch NaCl, khí Cl₂ ở anode phản ứng ngay với NaOH sinh ra tạo dung dịch nào?",
        "en": "When electrolyzing aqueous NaCl WITHOUT a diaphragm, anode Cl₂ reacts immediately with NaOH to produce:"
      },
      "options": {
        "vi": [
          "Muối NaClO₃ tinh khiết ở 25 °C",
          "Chỉ thu được nước cất",
          "Dung dịch HCl đặc",
          "Nước Javel (hỗn hợp NaCl + NaClO + H₂O) có tính tẩy màu mạnh làm phai màu cánh hoa hồng/giấy màu"
        ],
        "en": [
          "Pure NaClO₃ at 25 °C",
          "Pure distilled water",
          "Conc. HCl",
          "Javel bleach solution (NaCl + NaClO + H₂O) that strongly bleaches rose petals/colored paper"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phương trình tổng quát điều chế nước Javel bằng điện phân dung dịch NaCl KHÔNG có màng ngăn là:",
        "en": "What is the overall equation for producing Javel bleach via diaphragmless NaCl electrolysis?"
      },
      "options": {
        "vi": [
          "2NaCl —(đpnc)→ 2Na + Cl₂↑",
          "NaCl + H₂O → NaH + HClO",
          "NaCl + H₂O —(đpdd, kmn)→ NaClO + H₂↑",
          "2NaCl + 2H₂O → 2NaOH + H₂↑ + Cl₂↑"
        ],
        "en": [
          "2NaCl (molten) → 2Na + Cl₂↑",
          "NaCl + H₂O → NaH + HClO",
          "NaCl + H₂O —(no diaphragm)→ NaClO + H₂↑",
          "2NaCl + 2H₂O → 2NaOH + H₂↑ + Cl₂↑"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Tại sao khi điện phân dung dịch NaCl trong nước KHÔNG thu được kim loại Na ở cathode (muốn điều chế Na phải điện phân NaCl nóng chảy)?",
        "en": "Why does aqueous NaCl electrolysis NOT yield metallic Na at the cathode (requiring molten NaCl instead)?"
      },
      "options": {
        "vi": [
          "Vì NaCl không phân li ra ion Na⁺ trong nước",
          "Vì trong dung dịch nước, H₂O dễ bị khử hơn ion Na⁺ rất nhiều (E°(Na⁺/Na) = −2,71 V quá âm), nên H₂O nhận electron tạo H₂ và OH⁻",
          "Vì than chì không dẫn điện với Na⁺",
          "Vì Na bị khí O₂ hòa tan"
        ],
        "en": [
          "NaCl does not ionize in water",
          "Water is far more easily reduced than Na⁺ (E° = −2.71 V), so H₂O is reduced to H₂ and OH⁻ instead",
          "Graphite blocks Na⁺",
          "O₂ dissolves Na"
        ]
      },
      "ans": 1
    }
  ],
  "h12_b19_metal_nonmetal": [
    {
      "q": {
        "vi": "Khi đốt dải kim loại magnesium (Mg) bằng kẹp sắt/muỗng đốt rồi đưa vào bình khí O₂ (hoặc ngoài không khí), hiện tượng đặc trưng là:",
        "en": "Burning magnesium (Mg) ribbon in air or O₂ produces:"
      },
      "options": {
        "vi": [
          "Không bắt cháy ở nhiệt độ đèn cồn",
          "Tạo lớp chất lỏng màu xanh lam",
          "Cháy sáng chói lòa phát ánh sáng trắng cường độ mạnh (tạo khói và tro bột trắng MgO)",
          "Cháy với ngọn lửa màu xanh tím dịu nhẹ"
        ],
        "en": [
          "Does not ignite over a spirit lamp",
          "Forms a blue liquid",
          "Blindingly brilliant white glare producing white MgO smoke and ash",
          "Calm blue-violet flame"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Cảnh báo an toàn quan trọng cho mắt khi quan sát phản ứng đốt cháy dải Mg là:",
        "en": "What critical eye-safety rule applies when burning magnesium ribbon?"
      },
      "options": {
        "vi": [
          "Thổi mạnh trực tiếp vào bột MgO đang cháy",
          "Dập đám cháy Mg bằng nước lạnh",
          "Đưa mắt càng sát dải Mg đang cháy càng dễ thấy",
          "Không nhìn chằm chằm trực tiếp vào tâm ngọn lửa Mg (giàu tia UV và ánh sáng chói dễ tổn thương võng mạc)"
        ],
        "en": [
          "Blow directly on burning MgO",
          "Pour water on burning Mg",
          "Look as close as possible",
          "Do not stare directly into the intense UV-rich white flame (risk of retinal damage)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Đun nóng nhẹ hỗn hợp bột nhôm (Al) và bột lưu huỳnh (S) (tỉ lệ mol 2 : 3) xảy ra phản ứng tỏa nhiệt mạnh tạo hợp chất nào?",
        "en": "Heating aluminum (Al) and sulfur (S) powders (2:3 molar ratio) exothermically forms:"
      },
      "options": {
        "vi": [
          "Al₂S₃ (aluminum sulfide): 2Al + 3S —(t°)→ Al₂S₃",
          "AlS",
          "Al₃S₂",
          "Al₂(SO₄)₃"
        ],
        "en": [
          "Al₂S₃ (aluminum sulfide): 2Al + 3S —(heat)→ Al₂S₃",
          "AlS",
          "Al₃S₂",
          "Al₂(SO₄)₃"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Trong mọi phản ứng giữa kim loại (Mg, Al, Fe, Na) và phi kim (O₂, S, Cl₂), tính chất hóa học chung đặc trưng của kim loại là:",
        "en": "Across all metal + nonmetal reactions (Mg/Al/Fe/Na with O₂/S/Cl₂), what is the universal chemical property of metals?"
      },
      "options": {
        "vi": [
          "Tính oxi hóa mạnh (nhận electron tạo anion)",
          "Tính khử (dễ nhường electron hóa trị tạo cation kim loại Mⁿ⁺)",
          "Tính trơ hoàn toàn",
          "Tính acid mạnh"
        ],
        "en": [
          "Strong oxidizing property",
          "Reducing property (readily losing valence electrons to form metal cations Mⁿ⁺)",
          "Chemical inertness",
          "Strong acidity"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Lớp cát mịn khô ở đáy bình phản ứng đốt Mg trong O₂ có tác dụng gì?",
        "en": "Why place a dry sand layer at the bottom of the jar when burning Mg in O₂?"
      },
      "options": {
        "vi": [
          "Hòa tan bột MgO tạo dung dịch trong",
          "Làm tăng cường độ tia UV",
          "Cách nhiệt bảo vệ đáy bình thủy tinh không bị nứt vỡ do nhiệt độ cháy rất cao của Mg",
          "Tạo thêm khí O₂ cho phản ứng"
        ],
        "en": [
          "Dissolves MgO",
          "Boosts UV emission",
          "Thermally insulates the glass base from intense heat of burning Mg so it does not crack",
          "Generates extra O₂"
        ]
      },
      "ans": 2
    }
  ],
  "h12_b19_zn_h2so4": [
    {
      "q": {
        "vi": "Khi thả viên kẽm (Zn) vào ống nghiệm chứa dung dịch H₂SO₄ loãng 10%, hiện tượng quan sát được là:",
        "en": "Dropping zinc (Zn) into dilute 10% H₂SO₄ produces:"
      },
      "options": {
        "vi": [
          "Tạo khí SO₂ mùi hắc và dung dịch xanh lam",
          "Không có hiện tượng gì ở nhiệt độ phòng",
          "Xuất hiện kết tủa màu đen ngay lập tức",
          "Viên Zn tan dần, sủi bọt khí không màu H₂↑ mạnh trên bề mặt kim loại và dung dịch ấm lên"
        ],
        "en": [
          "Pungent SO₂ and blue solution",
          "No reaction at room temperature",
          "Immediate black precipitate",
          "Zn dissolves with vigorous colorless H₂↑ bubbles and gentle warming"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phương trình phản ứng giữa Zn và H₂SO₄ loãng 10% là:",
        "en": "What is the balanced equation between Zn and dilute 10% H₂SO₄?"
      },
      "options": {
        "vi": [
          "Zn + H₂SO₄ (loãng) → ZnSO₄ + H₂↑",
          "2Zn + H₂SO₄ → Zn₂SO₄ + H₂↑",
          "Zn + H₂SO₄ → ZnO + H₂S",
          "Zn + 2H₂SO₄ (loãng) → ZnSO₄ + SO₂↑ + 2H₂O"
        ],
        "en": [
          "Zn + H₂SO₄ (dilute) → ZnSO₄ + H₂↑",
          "2Zn + H₂SO₄ → Zn₂SO₄ + H₂↑",
          "Zn + H₂SO₄ → ZnO + H₂S",
          "Zn + 2H₂SO₄ (dilute) → ZnSO₄ + SO₂↑ + 2H₂O"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi nhỏ thêm vài giọt dung dịch CuSO₄ vào ống nghiệm đang có Zn + H₂SO₄ loãng, tốc độ thoát khí H₂ thay đổi thế nào?",
        "en": "Adding a few drops of CuSO₄ to a tube of Zn + dilute H₂SO₄ affects H₂ gas evolution how?"
      },
      "options": {
        "vi": [
          "Tốc độ không thay đổi",
          "Tốc độ thoát khí H₂ TĂNG LÊN RÕ RỆT do Cu sinh ra bám lên Zn tạo hàng loạt pin điện hóa Zn–Cu gây ăn mòn điện hóa",
          "Phản ứng dừng hẳn lại ngay lập tức",
          "Khí H₂ chuyển thành khí SO₂"
        ],
        "en": [
          "Rate stays unchanged",
          "H₂ evolution ACCELERATES markedly as displaced Cu coats Zn, forming galvanic Zn–Cu microcells",
          "Reaction stops immediately",
          "Gas changes to SO₂"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Vì sao bài thí nghiệm Hóa 12 KNTT chỉ định dùng H₂SO₄ 10% (loãng) chứ không dùng H₂SO₄ đặc 98% khi khảo sát kim loại + acid giải phóng H₂?",
        "en": "Why specify dilute 10% H₂SO₄ instead of conc. 98% H₂SO₄ for demonstrating metal + acid → H₂?"
      },
      "options": {
        "vi": [
          "H₂SO₄ 10% sinh ra khí O₂ tinh khiết",
          "H₂SO₄ đặc không phản ứng với Zn",
          "H₂SO₄ loãng oxi hóa bằng ion H⁺ giải phóng khí H₂; còn H₂SO₄ đặc oxi hóa bằng S(+6) tạo ra SO₂/H₂S/S chứ không tạo H₂",
          "H₂SO₄ đặc đông đặc ở 25 °C"
        ],
        "en": [
          "10% H₂SO₄ yields pure O₂",
          "Conc. H₂SO₄ ignores Zn",
          "Dilute H₂SO₄ oxidizes via H⁺ producing H₂; conc. H₂SO₄ oxidizes via S(+6) yielding SO₂/H₂S/S instead of H₂",
          "Conc. H₂SO₄ freezes at 25 °C"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Điều kiện về thế điện cực chuẩn để một kim loại M đẩy được khí H₂ ra khỏi dung dịch H₂SO₄ loãng là:",
        "en": "What standard reduction potential condition allows metal M to displace H₂ from dilute H₂SO₄?"
      },
      "options": {
        "vi": [
          "E°(Mⁿ⁺/M) > +0,34 V",
          "Mọi kim loại đều đẩy được H₂",
          "E°(Mⁿ⁺/M) = +0,80 V",
          "E°(Mⁿ⁺/M) < 0,00 V (kim loại đứng trước H trong dãy điện hóa)"
        ],
        "en": [
          "E° > +0.34 V",
          "All metals displace H₂",
          "E° = +0.80 V",
          "E°(Mⁿ⁺/M) < 0.00 V (metal lies above H in the electrochemical series)"
        ]
      },
      "ans": 3
    }
  ],
  "h12_b19_fe_cuso4": [
    {
      "q": {
        "vi": "Khi nhúng một chiếc đinh sắt (Fe) đã đánh sạch bề mặt vào ống nghiệm chứa dung dịch CuSO₄ màu xanh lam, hiện tượng sau vài phút là:",
        "en": "Dipping a clean iron nail (Fe) into blue aqueous CuSO₄ produces what after a few minutes?"
      },
      "options": {
        "vi": [
          "Lớp kim loại đồng (Cu) màu ĐỎ NÂU bám kín phần đinh ngập trong dung dịch (đúng đến mặt thoáng) và màu xanh lam của CuSO₄ nhạt dần sang xanh lục nhạt",
          "Sủi bọt khí H₂ dữ dội và đinh hóa trắng",
          "Toàn bộ đinh kể cả phần đầu nhô trên không khí đều đổi màu đỏ",
          "Không có hiện tượng gì xảy ra"
        ],
        "en": [
          "Reddish-brown Cu coats the SUBMERGED portion of the nail (strictly up to the meniscus) while blue CuSO₄ fades toward pale green",
          "Vigorous H₂ bubbles and nail turns white",
          "Even the dry upper tip turns red",
          "No observable change"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình ion rút gọn của phản ứng giữa đinh sắt và dung dịch CuSO₄ là:",
        "en": "What is the net ionic equation for the iron nail in aqueous CuSO₄?"
      },
      "options": {
        "vi": [
          "2Fe + 3Cu²⁺ → 2Fe³⁺ + 3Cu↓",
          "Fe + Cu²⁺ → Fe²⁺ + Cu↓",
          "Fe + SO₄²⁻ → FeSO₄",
          "Fe²⁺ + Cu → Fe + Cu²⁺"
        ],
        "en": [
          "2Fe + 3Cu²⁺ → 2Fe³⁺ + 3Cu↓",
          "Fe + Cu²⁺ → Fe²⁺ + Cu↓",
          "Fe + SO₄²⁻ → FeSO₄",
          "Fe²⁺ + Cu → Fe + Cu²⁺"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Sau phản ứng Fe + CuSO₄ → FeSO₄ + Cu↓ (biết Fe = 56, Cu = 64), khối lượng chiếc đinh sắt sau khi lấy ra rửa nhẹ và thấm khô sẽ thay đổi ra sao?",
        "en": "After Fe + CuSO₄ → FeSO₄ + Cu↓ (Fe = 56, Cu = 64), how does the nail’s mass change?"
      },
      "options": {
        "vi": [
          "Hoàn toàn không đổi",
          "Giảm về một nửa",
          "Tăng lên (cứ 1 mol Fe = 56 g tan ra thì có 1 mol Cu = 64 g bám vào, tăng Δm = +8 g mỗi mol phản ứng)",
          "Giảm đi 8 g mỗi mol"
        ],
        "en": [
          "Remains constant",
          "Halves",
          "Increases (+8 g per mol reacted since 64 g Cu plates out per 56 g Fe dissolved)",
          "Decreases by 8 g per mol"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao phần đinh sắt nhô phía trên mặt thoáng dung dịch CuSO₄ không bị phủ đồng đỏ?",
        "en": "Why does the upper portion of the iron nail above the CuSO₄ meniscus stay uncoated?"
      },
      "options": {
        "vi": [
          "Vì đồng chỉ bám ở đáy ống nghiệm",
          "Vì không khí hòa tan hết lớp đồng",
          "Vì phần trên được làm bằng nhựa",
          "Vì phản ứng trao đổi electron giữa Fe và Cu²⁺ chỉ xảy ra tại bề mặt kim loại tiếp xúc trực tiếp với dung dịch chứa ion Cu²⁺"
        ],
        "en": [
          "Copper only sticks at the bottom",
          "Air dissolves copper",
          "Upper tip is plastic",
          "Electron transfer between Fe and Cu²⁺ occurs strictly where metal contacts the aqueous Cu²⁺ ions"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Dựa vào thế điện cực chuẩn E°(Fe²⁺/Fe) = −0,44 V và E°(Cu²⁺/Cu) = +0,34 V, phản ứng xảy ra tự phát theo chiều:",
        "en": "From E°(Fe²⁺/Fe) = −0.44 V and E°(Cu²⁺/Cu) = +0.34 V, the spontaneous direction is:"
      },
      "options": {
        "vi": [
          "Fe khử nước tạo NaOH",
          "Fe khử Cu²⁺ thành Cu (quy tắc alpha: chất khử mạnh hơn + chất oxi hóa mạnh hơn → yếu hơn)",
          "Cả hai chiều không xảy ra",
          "Cu khử Fe²⁺ thành Fe"
        ],
        "en": [
          "Fe reduces water to NaOH",
          "Fe reduces Cu²⁺ to Cu (stronger reducer + stronger oxidizer → weaker pair)",
          "Neither direction proceeds",
          "Cu reduces Fe²⁺ to Fe"
        ]
      },
      "ans": 1
    }
  ],
  "h12_b22_fe_corrosion": [
    {
      "q": {
        "vi": "Trong thí nghiệm ăn mòn điện hóa sắt gồm 3 ống nghiệm: Ống 1 (đinh Fe trong nước muối), Ống 2 (đinh Fe quấn dây đồng Fe–Cu trong nước muối có chỉ thị K₃[Fe(CN)₆]), Ống 3 (đinh Fe trong nước đun sôi có lớp dầu phủ kín mặt). Ống nào bị ăn mòn NHANH NHẤT và ống nào KHÔNG bị ăn mòn?",
        "en": "Comparing Tube 1 (Fe nail in brine), Tube 2 (Fe–Cu coupled nail in brine + K₃[Fe(CN)₆]), and Tube 3 (Fe in boiled water under oil seal), which corrodes FASTEST and which does NOT corrode?"
      },
      "options": {
        "vi": [
          "Ống 2 (Fe–Cu) ăn mòn NHANH NHẤT (lên màu xanh Berlin đậm do Fe²⁺); Ống 3 (lớp dầu ngăn O₂) KHÔNG bị ăn mòn",
          "Ống 1 ăn mòn nhanh hơn ống 2",
          "Cả 3 ống bị ăn mòn tốc độ như nhau",
          "Ống 3 ăn mòn nhanh nhất vì lớp dầu là acid"
        ],
        "en": [
          "Tube 2 (Fe–Cu) corrodes FASTEST (intense Prussian blue from Fe²⁺); Tube 3 (oil-sealed) does NOT corrode",
          "Tube 1 corrodes faster than tube 2",
          "All three corrode equally",
          "Tube 3 corrodes fastest"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Ba điều kiện BẮT BUỘC phải thỏa mãn đồng thời để xảy ra ăn mòn điện hóa học là:",
        "en": "What three conditions must ALL be satisfied simultaneously for electrochemical corrosion?"
      },
      "options": {
        "vi": [
          "Chỉ cần 1 thanh kim loại đặt trong không khí khô tuyệt đối",
          "Chỉ cần hai thanh kim loại giống hệt nhau ngâm trong dầu",
          "Chỉ cần đun nóng kim loại trên 500 °C",
          "(1) Hai điện cực bản chất khác nhau; (2) Tiếp xúc trực tiếp hoặc qua dây dẫn; (3) Cùng tiếp xúc với một dung dịch chất điện li"
        ],
        "en": [
          "One metal in completely dry air",
          "Two identical metals in oil",
          "Heating above 500 °C",
          "(1) Two dissimilar electrodes; (2) Direct or wired electrical contact; (3) Both contacting a shared electrolyte"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Trong cặp điện cực Fe–Cu ngâm trong dung dịch điện li (nước muối ẩm), điện cực nào là ANODE bị ăn mòn?",
        "en": "In an Fe–Cu couple immersed in saltwater electrolyte, which metal acts as the corroding ANODE?"
      },
      "options": {
        "vi": [
          "Sắt (Fe) là anode vì có tính khử mạnh hơn Cu (E°(Fe²⁺/Fe) = −0,44 V < E°(Cu²⁺/Cu) = +0,34 V): Fe → Fe²⁺ + 2e",
          "Đồng (Cu) là anode bị tan ra trước",
          "Cả Fe và Cu bị ăn mòn với tốc độ bằng nhau",
          "Nước muối bị ăn mòn còn Fe giữ nguyên"
        ],
        "en": [
          "Iron (Fe) is the anode (more reactive: −0.44 V < +0.34 V), oxidizing via Fe → Fe²⁺ + 2e",
          "Copper corrodes first",
          "Both corrode equally",
          "Only saltwater reacts"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Màu xanh đậm (xanh Berlin / Turnbull) xuất hiện quanh đinh Fe–Cu khi nhỏ thuốc thử K₃[Fe(CN)₆] (potassium ferricyanide) chứng tỏ:",
        "en": "The deep Prussian/Turnbull blue around the Fe–Cu nail with K₃[Fe(CN)₆] confirms:"
      },
      "options": {
        "vi": [
          "Có mặt ion Cu²⁺",
          "Lớp dầu đã tan vào nước",
          "Quá trình oxi hóa Fe sinh ra nhiều ion Fe²⁺ tan vào dung dịch ngay tại bề mặt đinh sắt",
          "Có mặt khí Cl₂"
        ],
        "en": [
          "Presence of Cu²⁺",
          "Oil dissolved in water",
          "Rapid oxidation of Fe releasing aqueous Fe²⁺ ions at the iron surface",
          "Presence of Cl₂"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vai trò của lớp dầu thực vật / paraffin phủ trên mặt ống nghiệm 3 (nước đã đun sôi đuổi khí) là:",
        "en": "What is the role of the oil layer floating on boiled water in tube 3?"
      },
      "options": {
        "vi": [
          "Ngăn không cho khí O₂ từ không khí hòa tan trở lại vào nước, chứng minh thiếu O₂ sắt không bị gỉ điện hóa",
          "Tạo lớp sơn dẫn điện trên đinh sắt",
          "Hấp thụ ion Fe²⁺ làm mất màu",
          "Cung cấp chất điện li mạnh cho sắt"
        ],
        "en": [
          "Blocks atmospheric O₂ from redissolving, proving iron does not rust without O₂",
          "Coats the nail conductively",
          "Absorbs Fe²⁺",
          "Supplies strong electrolyte"
        ]
      },
      "ans": 0
    }
  ],
  "h12_b22_cathodic_protection": [
    {
      "q": {
        "vi": "Khi ngâm đinh sắt quấn dây kẽm (Fe–Zn) vào dung dịch NaCl có thêm chỉ thị phenolphthalein và K₃[Fe(CN)₆], hiện tượng quan sát được là:",
        "en": "Immersing a zinc-wrapped iron nail (Fe–Zn) in aqueous NaCl with phenolphthalein + K₃[Fe(CN)₆] shows:"
      },
      "options": {
        "vi": [
          "Đinh Fe bị gỉ đỏ và lên màu xanh Berlin cực đậm",
          "Dây kẽm (Zn) bị ăn mòn trước; quanh đinh Fe KHÔNG có màu xanh Berlin (Fe được bảo vệ!) và quanh Fe xuất hiện màu HỒNG (OH⁻ sinh ra tại cathode)",
          "Không có bất kỳ phản ứng điện hóa nào xảy ra",
          "Dây Zn sáng bóng còn đinh Fe tan hết"
        ],
        "en": [
          "Fe rusts heavily with intense blue",
          "Zn corrodes preferentially; NO Prussian blue appears on Fe (Fe is protected!) while PINK (OH⁻) appears at the Fe cathode",
          "No electrochemical process occurs",
          "Zn stays intact while Fe dissolves"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Trong phương pháp bảo vệ điện hóa vỏ tàu biển bằng thép (chứa Fe) gắn các tấm kẽm (Zn) ở phần chìm dưới nước, Zn và Fe đóng vai trò gì?",
        "en": "When bolting sacrificial zinc (Zn) blocks to a steel (Fe) ship hull underwater, what are the roles of Zn and Fe?"
      },
      "options": {
        "vi": [
          "Zn là ANODE hy sinh bị ăn mòn thay (Zn → Zn²⁺ + 2e); vỏ tàu Fe trở thành CATHODE được bảo vệ an toàn",
          "Fe là anode bị ăn mòn; Zn là cathode",
          "Zn đóng vai trò lớp sơn cách điện không tiếp xúc với nước",
          "Cả Zn và Fe đều là cathode"
        ],
        "en": [
          "Zn acts as the sacrificial ANODE (Zn → Zn²⁺ + 2e); the Fe hull becomes the protected CATHODE",
          "Fe is anode; Zn is cathode",
          "Zn acts as insulating paint",
          "Both are cathodes"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vì sao gắn đồng (Cu) vào đinh sắt làm sắt hỏng NHANH hơn, còn gắn kẽm (Zn) vào đinh sắt lại BẢO VỆ được sắt?",
        "en": "Why does coupling Cu to Fe ACCELERATE iron corrosion, whereas coupling Zn to Fe PROTECTS iron?"
      },
      "options": {
        "vi": [
          "Vì đồng tan trong nước biển",
          "Vì kẽm không dẫn điện",
          "Vì kẽm có khối lượng riêng lớn hơn đồng",
          "Vì E°(Zn²⁺/Zn) = −0,76 V < E°(Fe²⁺/Fe) = −0,44 V < E°(Cu²⁺/Cu) = +0,34 V — kim loại có tính khử mạnh hơn luôn là anode bị ăn mòn trước"
        ],
        "en": [
          "Cu dissolves in seawater",
          "Zn does not conduct",
          "Zn is denser than Cu",
          "E°(Zn²⁺/Zn) = −0.76 V < E°(Fe²⁺/Fe) = −0.44 V < E°(Cu²⁺/Cu) = +0.34 V — the more reactive metal always corrodes as the anode"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Quá trình khử xảy ra trên bề mặt đinh sắt (cathode) trong môi trường nước muối trung tính có hòa tan O₂ là:",
        "en": "What reduction half-reaction occurs on the protected Fe cathode in oxygenated neutral saltwater?"
      },
      "options": {
        "vi": [
          "2Na⁺ + 2e → 2Na",
          "2Cl⁻ → Cl₂ + 2e",
          "O₂ + 2H₂O + 4e → 4OH⁻ (làm phenolphthalein quanh đinh Fe chuyển sang màu hồng)",
          "Fe → Fe²⁺ + 2e"
        ],
        "en": [
          "2Na⁺ + 2e → 2Na",
          "2Cl⁻ → Cl₂ + 2e",
          "O₂ + 2H₂O + 4e → 4OH⁻ (turning phenolphthalein pink around the Fe nail)",
          "Fe → Fe²⁺ + 2e"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Ngoài phương pháp bảo vệ điện hóa (gắn Zn/Mg), biện pháp phổ biến khác để chống ăn mòn kim loại là:",
        "en": "Besides sacrificial-anode cathodic protection (Zn/Mg), what is another widespread anti-corrosion method?"
      },
      "options": {
        "vi": [
          "Ngâm kim loại thường xuyên trong nước muối loãng",
          "Đặt kim loại gần nơi có khí SO₂",
          "Phủ bề mặt (sơn, mạ kẽm/chromium, bôi dầu mỡ) để cách li kim loại khỏi môi trường ẩm và O₂",
          "Gắn thêm các tấm đồng lên bề mặt sắt"
        ],
        "en": [
          "Soaking regularly in saltwater",
          "Exposing to SO₂ gas",
          "Surface barrier coatings (paint, galvanizing, chrome plating, grease) isolating metal from moisture and O₂",
          "Bolting copper plates onto iron"
        ]
      },
      "ans": 2
    }
  ],
  "h12_b24_group1a_reactions": [
    {
      "q": {
        "vi": "So sánh mức độ mãnh liệt khi thả các mẩu kích thước bằng nhau của Li, Na và K (đã thấm dầu) vào nước lạnh có phenolphthalein:",
        "en": "Comparing equal-sized blotted pieces of Li, Na, and K in cold water with phenolphthalein:"
      },
      "options": {
        "vi": [
          "Cả ba phản ứng tốc độ hoàn toàn giống nhau",
          "Chỉ có Li phản ứng với nước lạnh",
          "Mức độ phản ứng tăng dần rõ rệt từ Li → Na → K (Li chạy êm; Na nóng chảy chạy nhanh; K tự bùng cháy ngọn lửa tím hồng!)",
          "Li phản ứng mãnh liệt nhất rồi đến Na, K yếu nhất"
        ],
        "en": [
          "All three react identically",
          "Only Li reacts with cold water",
          "Reactivity rises sharply Li < Na < K (Li skims calmly; Na melts and darts rapidly; K self-ignites with a lilac flame!)",
          "Li is most violent, K is weakest"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Quy luật biến đổi tính khử của các kim loại kiềm nhóm IA từ Li đến Cs khi đi từ trên xuống dưới là:",
        "en": "How does reducing power change down Group IA alkali metals from Li to Cs?"
      },
      "options": {
        "vi": [
          "Giảm dần từ Li đến Cs",
          "Không đổi vì cùng có 1 electron lớp ngoài cùng",
          "Tăng từ Li đến Na rồi giảm xuống K",
          "Tăng dần (do số lớp electron và bán kính nguyên tử tăng nhanh, năng lượng ion hóa giảm nên ngày càng dễ nhường 1 electron)"
        ],
        "en": [
          "Decreases down Group IA",
          "Constant since all have 1 valence electron",
          "Peaks at Na then drops",
          "Increases down the group (larger atomic radius and lower ionization energy make losing 1 valence electron easier)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vì sao các kim loại kiềm (Na, K) phải được bảo quản ngâm chìm trong dầu hỏa/paraffin khan và phải thấm khô dầu trên giấy lọc trước khi thí nghiệm?",
        "en": "Why are alkali metals (Na, K) stored submerged in anhydrous mineral oil and blotted on filter paper before use?"
      },
      "options": {
        "vi": [
          "Chúng phản ứng rất mạnh với O₂ và hơi ẩm trong không khí; thấm khô dầu giúp tránh khói/cháy dầu khi thả vào nước hay Cl₂",
          "Vì Na và K tan rất tốt trong dầu hỏa",
          "Dầu hỏa làm tăng nhiệt độ nóng chảy của Na lên 1000 °C",
          "Để nhuộm màu bạc cho kim loại"
        ],
        "en": [
          "They react rapidly with air O₂ and moisture; blotting removes oil before testing in water or Cl₂",
          "Na and K dissolve in oil",
          "Oil raises Na melting point to 1000 °C",
          "Oil dyes them silver"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi thả mẩu K vào nước có phenolphthalein, sản phẩm dung dịch thu được và màu sắc là:",
        "en": "Dropping K into water with phenolphthalein yields what product and solution color?"
      },
      "options": {
        "vi": [
          "Dung dịch KH có tính acid không màu",
          "Dung dịch KOH (base mạnh) làm phenolphthalein hóa HỒNG CÁNH SEN đậm và thoát khí H₂↑",
          "Dung dịch xanh lam",
          "Kết tủa trắng K₂O không tan"
        ],
        "en": [
          "Colorless acidic KH",
          "Strong alkali KOH turning phenolphthalein deep MAGENTA-PINK with H₂↑ gas",
          "Blue solution",
          "Insoluble white K₂O"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Tại sao khi đốt mẩu Na trên muỗng sắt rồi đưa vào bình khí Cl₂ lại sinh khói trắng dày đặc?",
        "en": "Why does molten Na lowered into a Cl₂ flask generate dense white smoke?"
      },
      "options": {
        "vi": [
          "Tạo thành vô số hạt tinh thể muối ăn NaCl rắn li ti lơ lửng trong bình (2Na + Cl₂ → 2NaCl)",
          "Do muối NaOH bị bay hơi",
          "Do hơi nước bốc lên từ đáy bình",
          "Do tạo khí H₂ bay lên"
        ],
        "en": [
          "Countless tiny solid NaCl crystal particles suspended as smoke (2Na + Cl₂ → 2NaCl)",
          "Vaporized NaOH",
          "Steam from the base",
          "H₂ gas rising"
        ]
      },
      "ans": 0
    }
  ],
  "h12_b24_flame_test": [
    {
      "q": {
        "vi": "Khi nhúng dây Platinum (Pt) sạch vào lần lượt dung dịch muối LiCl, NaCl, KCl rồi đưa vào vùng ngọn lửa không màu của đèn cồn, màu ngọn lửa đặc trưng là:",
        "en": "Dipping a clean platinum wire into LiCl, NaCl, and KCl solutions and holding it in the spirit-lamp flame yields:"
      },
      "options": {
        "vi": [
          "Li⁺: Đỏ tía (đỏ son); Na⁺: Vàng tươi chói; K⁺: Tím hoa cà (tím nhạt)",
          "Li⁺: Xanh lục; Na⁺: Tím; K⁺: Đỏ",
          "Cả ba ion đều cho ngọn lửa vàng giống nhau",
          "Li⁺: Vàng; Na⁺: Đỏ; K⁺: Xanh dương"
        ],
        "en": [
          "Li⁺: Crimson red; Na⁺: Intense bright yellow; K⁺: Pale lilac/violet",
          "Li⁺: Green; Na⁺: Violet; K⁺: Red",
          "All three give yellow flames",
          "Li⁺: Yellow; Na⁺: Red; K⁺: Blue"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Tại sao trước mỗi lần thử mẫu muối mới, phải rửa dây Pt trong dung dịch HCl đặc rồi đốt sạch trên ngọn lửa đèn cồn?",
        "en": "Why rinse the Pt wire in conc. HCl and flame-clean it between different salt tests?"
      },
      "options": {
        "vi": [
          "Để hòa tan bớt dây Platinum cho mỏng",
          "Để làm nguội ngọn lửa đèn cồn",
          "Chuyển muối tạp chất bám trên dây thành muối chloride dễ bay hơi và đốt bay hết, tránh ánh vàng rất mạnh của Na⁺ lẫn gây nhiễu",
          "Vì HCl tạo ra màu tím cho K⁺"
        ],
        "en": [
          "Thins the platinum wire",
          "Cools the spirit lamp",
          "Converts residual salts to volatile chlorides and burns them off so bright Na⁺ trace glare does not mask other colors",
          "HCl creates the lilac color"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Khi quan sát màu ngọn lửa của ion K⁺ (thường bị ánh sáng vàng chói của vết Na⁺ lẫn che mất), dụng cụ quang học chuyên dụng nào được đặt trước ngọn lửa?",
        "en": "Which optical filter is placed in front of the flame to observe pale lilac K⁺ light when trace yellow Na⁺ glare is present?"
      },
      "options": {
        "vi": [
          "Tấm kính lọc Cobalt màu xanh lam (hấp thụ bước sóng vàng của Na⁺, cho tia tím của K⁺ truyền qua rõ nét)",
          "Gương phẳng phản chiếu",
          "Tấm nhựa đỏ đậm",
          "Kính lúp hội tụ ánh sáng"
        ],
        "en": [
          "Blue Cobalt glass (absorbs yellow Na⁺ emission while transmitting lilac K⁺ light cleanly)",
          "Flat mirror",
          "Dark red plastic",
          "Magnifying loupe"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Trong thí nghiệm thử màu ngọn lửa, vùng nào của ngọn lửa đèn cồn bị đổi màu khi đưa đầu dây Pt nhúng muối vào?",
        "en": "Which region of the spirit-lamp flame shows the metal-ion coloration when inserting the dipped Pt wire?"
      },
      "options": {
        "vi": [
          "Toàn bộ thân lọ đèn cồn phát sáng",
          "Chỉ phần mặt bàn xung quanh đèn",
          "Chỉ vùng sát bấc đèn phía dưới đầu dây",
          "Từ vị trí tiếp xúc với đầu dây Pt trở LÊN phía trên theo dòng khí nóng bay lên (phần lửa dưới đầu dây không đổi màu)"
        ],
        "en": [
          "The whole glass lamp body glows",
          "Only the benchtop",
          "Only right at the wick below the wire",
          "From the Pt-wire contact point UPWARD along the rising hot gas plume (not below the wire)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Cơ sở vật lí của hiện tượng muối kim loại kiềm/kiềm thổ nhuộm màu đặc trưng ngọn lửa là:",
        "en": "What is the physical basis of characteristic flame test colors?"
      },
      "options": {
        "vi": [
          "Electron bị kích thích lên mức năng lượng cao rồi nhảy về mức cơ bản phát ra photon ánh sáng có bước sóng đặc trưng của từng nguyên tố",
          "Do phản ứng đốt cháy hoàn toàn ion Cl⁻",
          "Do dây Platinum bị nóng chảy đổi màu",
          "Do nước bốc hơi tạo cầu vồng"
        ],
        "en": [
          "Thermally excited electrons relax to lower energy levels, emitting element-specific visible photon wavelengths",
          "Combustion of Cl⁻ ions",
          "Melting platinum changes color",
          "Evaporating water makes a rainbow"
        ]
      },
      "ans": 0
    }
  ],
  "h12_b25_caso4_baso4": [
    {
      "q": {
        "vi": "Nhỏ dung dịch Na₂SO₄ (hoặc H₂SO₄ loãng) có cùng nồng độ vào ống 1 chứa CaCl₂ và ống 2 chứa BaCl₂ (nồng độ tương đương). Hiện tượng so sánh độ tan giữa CaSO₄ và BaSO₄ là:",
        "en": "Adding equal-molar Na₂SO₄ to tube 1 (CaCl₂) and tube 2 (BaCl₂) compares CaSO₄ vs BaSO₄ solubility as:"
      },
      "options": {
        "vi": [
          "Ống 1 tạo kết tủa dày hơn ống 2 rất nhiều",
          "Cả hai ống đều tan hoàn toàn không có kết tủa",
          "Ống 2 tạo kết tủa màu vàng đậm",
          "Ống 2 (BaCl₂) xuất hiện kết tủa trắng DÀY ĐẶC ngay lập tức (BaSO₄ hầu như không tan); Ống 1 (CaCl₂) chỉ vẩn đục nhẹ/chậm hơn rõ rệt (CaSO₄ ít tan hơn hẳn MgSO₄ nhưng tan nhiều hơn BaSO₄)"
        ],
        "en": [
          "Tube 1 precipitates far more heavily",
          "Neither precipitates",
          "Tube 2 gives deep yellow",
          "Tube 2 (BaCl₂) instantly forms a DENSE white precipitate (virtually insoluble BaSO₄); Tube 1 (CaCl₂) turns only faintly/slowly cloudy (sparingly soluble CaSO₄)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Quy luật biến đổi độ tan trong nước của các muối sulfate nhóm IIA (MSO₄) đi từ MgSO₄ → CaSO₄ → SrSO₄ → BaSO₄ là:",
        "en": "What is the water-solubility trend of Group IIA sulfates from MgSO₄ → CaSO₄ → SrSO₄ → BaSO₄?"
      },
      "options": {
        "vi": [
          "Tất cả đều tan hoàn toàn như Na₂SO₄",
          "Tất cả đều không tan như nhau",
          "GIẢM DẦN rõ rệt (MgSO₄ tan tốt > CaSO₄ ít tan > SrSO₄ rất ít tan > BaSO₄ hầu như không tan)",
          "Tăng dần từ MgSO₄ đến BaSO₄"
        ],
        "en": [
          "All are completely soluble",
          "All are equally insoluble",
          "DECREASES markedly down the group (soluble MgSO₄ > sparingly soluble CaSO₄ > SrSO₄ > practically insoluble BaSO₄)",
          "Increases down the group"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Ngược lại với muối sulfate (MSO₄), độ tan trong nước của các hydroxide nhóm IIA M(OH)₂ từ Mg(OH)₂ → Ca(OH)₂ → Sr(OH)₂ → Ba(OH)₂ biến đổi theo chiều nào?",
        "en": "In contrast to sulfates, how does Group IIA hydroxide M(OH)₂ solubility change from Mg(OH)₂ to Ba(OH)₂?"
      },
      "options": {
        "vi": [
          "Giảm dần từ Mg(OH)₂ đến Ba(OH)₂",
          "TĂNG DẦN (Mg(OH)₂ kết tủa trắng < Ca(OH)₂ ít tan < Ba(OH)₂ tan khá tốt)",
          "Tất cả đều không tan",
          "Không thay đổi"
        ],
        "en": [
          "Decreases down the group",
          "INCREASES down the group (insoluble Mg(OH)₂ < slightly soluble Ca(OH)₂ < soluble Ba(OH)₂)",
          "All are insoluble",
          "Stays constant"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Nhờ độ tan cực thấp (không tan cả trong acid dịch vị HCl) và khả năng cản tia X tốt, muối nào được dùng làm \"thuốc cản quang\" uống khi chụp X-quang đường tiêu hóa?",
        "en": "Because of ultra-low solubility (even in stomach HCl) and strong X-ray opacity, which salt serves as a GI X-ray contrast meal?"
      },
      "options": {
        "vi": [
          "BaSO₄ tinh khiết (barium sulfate)",
          "BaCO₃ (tan trong HCl dạ dày gây ngộ độc Ba²⁺)",
          "BaCl₂ (rất độc vì tan giải phóng Ba²⁺)",
          "MgSO₄"
        ],
        "en": [
          "Pure BaSO₄ (barium sulfate)",
          "BaCO₃ (dissolves in stomach HCl)",
          "BaCl₂ (highly toxic soluble Ba²⁺)",
          "MgSO₄"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Cân bằng độ tan ở 20 °C: độ tan của CaSO₄ khoảng 0,20 g/100 g H₂O, còn BaSO₄ chỉ khoảng 0,00024 g/100 g H₂O. Độ tan của CaSO₄ lớn gấp khoảng bao nhiêu lần BaSO₄?",
        "en": "At 20 °C, CaSO₄ solubility is ~0.20 g/100 g H₂O vs ~0.00024 g/100 g H₂O for BaSO₄. Roughly how many times more soluble is CaSO₄?"
      },
      "options": {
        "vi": [
          "Chỉ khoảng 2 lần",
          "Bằng nhau (1 lần)",
          "Nhỏ hơn 100 lần",
          "Gần 800 – 1000 lần"
        ],
        "en": [
          "Only about 2 times",
          "Equal (1×)",
          "100 times less",
          "Roughly 800–1000 times"
        ]
      },
      "ans": 3
    }
  ],
  "h12_b25_ions_group2a": [
    {
      "q": {
        "vi": "Để nhận biết riêng từng ion Ca²⁺, Ba²⁺, SO₄²⁻ và CO₃²⁻ trong các dung dịch riêng biệt, cặp thuốc thử hữu hiệu nhất là:",
        "en": "To identify aqueous Ca²⁺, Ba²⁺, SO₄²⁻, and CO₃²⁻ cleanly, which combination of tests works best?"
      },
      "options": {
        "vi": [
          "Chỉ dùng giấy quỳ tím cho cả 4 ion",
          "Chỉ dùng nước cất lạnh",
          "Chỉ dùng hồ tinh bột",
          "Dung dịch HCl (nhận CO₃²⁻ sủi bọt CO₂), dung dịch BaCl₂/Na₂SO₄ (nhận SO₄²⁻/Ba²⁺ tủa trắng BaSO₄ không tan trong HCl) và thử màu ngọn lửa (Ca²⁺ đỏ cam; Ba²⁺ xanh lục)"
        ],
        "en": [
          "Only purple litmus",
          "Cold distilled water",
          "Starch paste",
          "Dilute HCl (CO₃²⁻ fizzes CO₂), BaCl₂/Na₂SO₄ (white acid-insoluble BaSO₄↓), and flame tests (Ca²⁺ brick-red/orange; Ba²⁺ apple-green)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Khi nhỏ dung dịch Na₂CO₃ vào ống chứa CaCl₂ hoặc BaCl₂ đều tạo kết tủa trắng (CaCO₃↓ / BaCO₃↓). Làm thế nào chứng minh kết tủa đó là muối CARBONATE chứ không phải SULFATE?",
        "en": "Both CaCO₃↓ and BaCO₃↓ are white precipitates. How do you prove a white precipitate is a CARBONATE rather than BaSO₄?"
      },
      "options": {
        "vi": [
          "Nhỏ thêm phenolphthalein",
          "Đưa nam châm lại gần",
          "Nhỏ dung dịch HCl loãng vào: kết tủa carbonate tan hoàn toàn và sủi bọt khí không màu CO₂↑; còn BaSO₄ không tan và không có khí",
          "Đun nóng với nước cất xem có tan không"
        ],
        "en": [
          "Add phenolphthalein",
          "Test with a magnet",
          "Add dilute HCl: carbonates dissolve completely with colorless CO₂↑ fizz, whereas BaSO₄ stays insoluble with no gas",
          "Heat with plain water"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Màu ngọn lửa đặc trưng khi thử muối của Ca²⁺ và Ba²⁺ trên dây Platinum lần lượt là:",
        "en": "What are the characteristic flame-test colors of Ca²⁺ and Ba²⁺ salts?"
      },
      "options": {
        "vi": [
          "Ca²⁺: Vàng tươi; Ba²⁺: Tím nhạt",
          "Ca²⁺: Đỏ cam (đỏ gạch); Ba²⁺: Xanh lục vàng (lục táo)",
          "Cả hai đều không nhuộm màu ngọn lửa",
          "Ca²⁺: Xanh dương; Ba²⁺: Đỏ tía"
        ],
        "en": [
          "Ca²⁺: Bright yellow; Ba²⁺: Pale lilac",
          "Ca²⁺: Orange-red (brick-red); Ba²⁺: Yellow-green (apple-green)",
          "Neither colors a flame",
          "Ca²⁺: Blue; Ba²⁺: Crimson"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Phương trình ion rút gọn khi nhỏ dung dịch HCl vào mẫu chứa ion CO₃²⁻ là:",
        "en": "What is the net ionic equation when dilute HCl is added to a CO₃²⁻ sample?"
      },
      "options": {
        "vi": [
          "CO₃²⁻ + 2H⁺ → H₂O + CO₂↑",
          "CO₃²⁻ + 2Cl⁻ → COCl₂ + O₂",
          "CO₃²⁻ + H⁺ → CO₂↑ + OH⁻",
          "Ca²⁺ + CO₃²⁻ → CaO + CO₂"
        ],
        "en": [
          "CO₃²⁻ + 2H⁺ → H₂O + CO₂↑",
          "CO₃²⁻ + 2Cl⁻ → COCl₂ + O₂",
          "CO₃²⁻ + H⁺ → CO₂↑ + OH⁻",
          "Ca²⁺ + CO₃²⁻ → CaO + CO₂"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Tại sao khi nhận biết ion SO₄²⁻ bằng dung dịch BaCl₂ luôn phải acid hóa mẫu thử bằng HCl (hoặc HNO₃) trước?",
        "en": "Why acidify the sample with HCl (or HNO₃) before testing SO₄²⁻ with BaCl₂?"
      },
      "options": {
        "vi": [
          "Để tăng lượng kết tủa BaCO₃",
          "Để hòa tan kết tủa BaSO₄",
          "Để đổi màu dung dịch sang tím",
          "Để phá hủy các ion gây nhiễu như CO₃²⁻, SO₃²⁻ (tạo BaCO₃↓, BaSO₃↓ cũng màu trắng nhưng tan trong acid)"
        ],
        "en": [
          "Increases BaCO₃ yield",
          "Dissolves BaSO₄",
          "Turns liquid purple",
          "Eliminates interfering CO₃²⁻/SO₃²⁻ (whose white Ba²⁺ salts dissolve in acid)"
        ]
      },
      "ans": 3
    }
  ],
  "h12_b27_kmno4_fe2": [
    {
      "q": {
        "vi": "Trong phép chuẩn độ dung dịch FeSO₄ (môi trường H₂SO₄ loãng) bằng dung dịch chuẩn KMnO₄ 0,02 M trên burette, vì sao KHÔNG cần thêm chất chỉ thị màu bên ngoài?",
        "en": "When titrating acidified FeSO₄ with standard 0.02 M KMnO₄ from a burette, why is NO external indicator needed?"
      },
      "options": {
        "vi": [
          "Vì KMnO₄ tự làm chỉ thị: khi Fe²⁺ còn dư mỗi giọt KMnO₄ tím mất màu ngay; vừa dư 1 giọt KMnO₄ cả bình tam giác chuyển màu HỒNG NHẠT bền 20–30 giây",
          "Vì H₂SO₄ loãng tự chuyển màu đỏ",
          "Vì phản ứng tạo kết tủa xanh lam làm chỉ thị",
          "Vì FeSO₄ có màu tím đậm"
        ],
        "en": [
          "KMnO₄ is self-indicating: purple vanishes while Fe²⁺ remains, and the first excess drop tints the flask FAINT PINK persisting 20–30 s",
          "Dilute H₂SO₄ turns red",
          "Blue precipitate acts as indicator",
          "FeSO₄ is deep purple"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vì dung dịch KMnO₄ có màu tím rất đậm che khuất đáy mặt khum, cách đọc vạch chia chính xác trên burette đối với KMnO₄ là:",
        "en": "Because dark-purple KMnO₄ obscures the bottom of the meniscus, how do you read the KMnO₄ burette scale?"
      },
      "options": {
        "vi": [
          "Cố gắng đoán đáy mặt khum từ phía trên",
          "Pha loãng KMnO₄ cho trong suốt rồi mới đọc",
          "Đọc ước lượng chênh lệch ±2 mL",
          "Đặt mắt ngang bằng và đọc theo MÉP TRÊN cùng của mặt thoáng chất lỏng tím (nhất quán cả đầu lẫn cuối)"
        ],
        "en": [
          "Guess the hidden bottom",
          "Dilute KMnO₄ until clear",
          "Estimate to ±2 mL",
          "Read eye-level at the UPPER rim/edge of the dark-purple meniscus consistently for both initial and final readings"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Phương trình hóa học cân bằng của phản ứng chuẩn độ FeSO₄ bằng KMnO₄ trong môi trường H₂SO₄ loãng là:",
        "en": "What is the balanced equation for titrating FeSO₄ with KMnO₄ in dilute H₂SO₄?"
      },
      "options": {
        "vi": [
          "10FeSO₄ + 2KMnO₄ + 8H₂SO₄ → 5Fe₂(SO₄)₃ + K₂SO₄ + 2MnSO₄ + 8H₂O",
          "2FeSO₄ + 2KMnO₄ + 2H₂SO₄ → Fe₂(SO₄)₃ + 2MnSO₄ + 2H₂O",
          "5FeSO₄ + KMnO₄ + 4H₂SO₄ → 5FeSO₄ + MnO₂ + 4H₂O",
          "FeSO₄ + KMnO₄ → Fe(OH)₃ + MnO₂"
        ],
        "en": [
          "10FeSO₄ + 2KMnO₄ + 8H₂SO₄ → 5Fe₂(SO₄)₃ + K₂SO₄ + 2MnSO₄ + 8H₂O",
          "2FeSO₄ + 2KMnO₄ + 2H₂SO₄ → Fe₂(SO₄)₃ + 2MnSO₄ + 2H₂O",
          "5FeSO₄ + KMnO₄ + 4H₂SO₄ → 5FeSO₄ + MnO₂ + 4H₂O",
          "FeSO₄ + KMnO₄ → Fe(OH)₃ + MnO₂"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Vì sao phải acid hóa dung dịch FeSO₄ bằng H₂SO₄ loãng (chứ không dùng HCl hay để trung tính)?",
        "en": "Why acidify FeSO₄ with dilute H₂SO₄ rather than leaving it neutral or using HCl?"
      },
      "options": {
        "vi": [
          "Để tăng nhiệt độ bình lên 100 °C",
          "Môi trường H₂SO₄ loãng giúp MnO₄⁻ khử sạch về Mn²⁺ không màu (tránh tủa nâu MnO₂ cản quan sát như môi trường trung tính, và tránh Cl⁻ trong HCl bị KMnO₄ oxi hóa thành Cl₂ gây sai số!)",
          "H₂SO₄ loãng làm dung dịch có màu tím đậm hơn",
          "HCl làm kết tủa FeSO₄ ngay lập tức"
        ],
        "en": [
          "Heats flask to 100 °C",
          "Dilute H₂SO₄ ensures clean reduction to colorless Mn²⁺ (avoiding brown MnO₂ in neutral water and Cl⁻ oxidation by KMnO₄ in HCl)",
          "Makes purple darker",
          "HCl precipitates FeSO₄"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Chuẩn độ 10,0 mL dung dịch FeSO₄ (trong H₂SO₄ loãng) tốn vừa đúng 10,0 mL dung dịch KMnO₄ 0,020 M. Theo tỉ lệ mol Fe²⁺ : MnO₄⁻ = 5 : 1, nồng độ mol của FeSO₄ là:",
        "en": "Titrating 10.0 mL acidified FeSO₄ requires 10.0 mL of 0.020 M KMnO₄. Using Fe²⁺ : MnO₄⁻ = 5 : 1, what is [FeSO₄]?"
      },
      "options": {
        "vi": [
          "0,100 M (vì C_Fe × 10 = 5 × 0,020 × 10)",
          "0,500 M",
          "0,004 M",
          "0,020 M"
        ],
        "en": [
          "0.100 M (since C_Fe × 10 = 5 × 0.020 × 10)",
          "0.500 M",
          "0.004 M",
          "0.020 M"
        ]
      },
      "ans": 0
    }
  ],
  "h12_b27_cu2_fe3_test": [
    {
      "q": {
        "vi": "Nhỏ dung dịch NaOH vào 3 ống nghiệm đựng riêng biệt CuSO₄ (Cu²⁺), FeCl₃ (Fe³⁺) và FeSO₄ (Fe²⁺). Màu sắc kết tủa đặc trưng lần lượt là:",
        "en": "Adding NaOH to separate tubes of CuSO₄ (Cu²⁺), FeCl₃ (Fe³⁺), and FeSO₄ (Fe²⁺) yields what precipitate colors?"
      },
      "options": {
        "vi": [
          "Cả 3 ống đều cho kết tủa trắng",
          "Cu²⁺: Nâu đỏ; Fe³⁺: Xanh lam; Fe²⁺: Vàng tươi",
          "Chỉ Fe³⁺ tạo kết tủa, Cu²⁺ không tạo kết tủa",
          "Cu²⁺: Xanh lam Cu(OH)₂↓ ; Fe³⁺: Nâu đỏ Fe(OH)₃↓ ; Fe²⁺: Trắng xanh Fe(OH)₂↓ (để ngoài không khí hóa nâu đỏ dần)"
        ],
        "en": [
          "All three give white precipitates",
          "Cu²⁺: Brown; Fe³⁺: Blue; Fe²⁺: Yellow",
          "Only Fe³⁺ precipitates",
          "Cu²⁺: Blue Cu(OH)₂↓ ; Fe³⁺: Reddish-brown Fe(OH)₃↓ ; Fe²⁺: Pale green-white Fe(OH)₂↓ (gradually browning in air)"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vì sao kết tủa trắng xanh Fe(OH)₂ tạo thành từ FeSO₄ + NaOH lại chuyển dần sang màu nâu đỏ ở bề mặt khi tiếp xúc với không khí?",
        "en": "Why does pale green-white Fe(OH)₂ gradually turn reddish-brown upon air exposure?"
      },
      "options": {
        "vi": [
          "Fe(OH)₂ dễ bị khí O₂ và hơi ẩm oxi hóa thành Fe(OH)₃ nâu đỏ: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓",
          "Ánh sáng biến đổi Fe²⁺ thành Cu²⁺",
          "NaOH dư nhuộm màu kết tủa",
          "Fe(OH)₂ phản ứng với N₂ trong không khí"
        ],
        "en": [
          "Air O₂ and water oxidize Fe(OH)₂ to reddish-brown Fe(OH)₃: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓",
          "Light converts Fe²⁺ to Cu²⁺",
          "Excess NaOH dyes it",
          "Reacts with air N₂"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Khi nhỏ dung dịch NH₃ đến DƯ vào kết tủa Cu(OH)₂ xanh lam và Fe(OH)₃ nâu đỏ, sự khác biệt rõ rệt là:",
        "en": "Adding EXCESS aqueous NH₃ to blue Cu(OH)₂ vs reddish-brown Fe(OH)₃ shows:"
      },
      "options": {
        "vi": [
          "Cả hai đều không tan",
          "Cu(OH)₂ tan hết tạo dung dịch phức màu xanh lam thẫm [Cu(NH₃)₄]²⁺; Fe(OH)₃ hoàn toàn không tan",
          "Fe(OH)₃ tan hết còn Cu(OH)₂ không tan",
          "Cả hai đều tan thành dung dịch không màu"
        ],
        "en": [
          "Neither dissolves",
          "Cu(OH)₂ dissolves into deep-blue [Cu(NH₃)₄]²⁺; Fe(OH)₃ remains completely insoluble",
          "Fe(OH)₃ dissolves; Cu(OH)₂ stays solid",
          "Both dissolve colorless"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Màu sắc đặc trưng của dung dịch chứa các phức aqua [Cu(H₂O)₆]²⁺, [Fe(H₂O)₆]³⁺ và [Fe(H₂O)₆]²⁺ trong nước lần lượt là:",
        "en": "What are the characteristic aqueous solution colors of Cu²⁺, Fe³⁺, and Fe²⁺ ions?"
      },
      "options": {
        "vi": [
          "Cu²⁺: Xanh lam ; Fe³⁺: Vàng nâu ; Fe²⁺: Xanh lục rất nhạt",
          "Cu²⁺: Tím; Fe³⁺: Đỏ rực; Fe²⁺: Đen",
          "Cả ba ion kim loại chuyển tiếp đều hoàn toàn không màu",
          "Cu²⁺: Vàng; Fe³⁺: Xanh lam; Fe²⁺: Hồng"
        ],
        "en": [
          "Cu²⁺: Blue ; Fe³⁺: Yellow-brown ; Fe²⁺: Very pale green",
          "Cu²⁺: Violet; Fe³⁺: Red; Fe²⁺: Black",
          "All three are colorless",
          "Cu²⁺: Yellow; Fe³⁺: Blue; Fe²⁺: Pink"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình ion rút gọn của phản ứng nhận biết ion Fe³⁺ bằng dung dịch kiềm NaOH là:",
        "en": "What is the net ionic equation for detecting Fe³⁺ with aqueous NaOH?"
      },
      "options": {
        "vi": [
          "Fe³⁺ + 2OH⁻ → Fe(OH)₂↓",
          "Fe³⁺ + OH⁻ → FeO + H⁺",
          "FeCl₃ + 3NaOH → FeNa₃ + 3HClO",
          "Fe³⁺ + 3OH⁻ → Fe(OH)₃↓ (nâu đỏ)"
        ],
        "en": [
          "Fe³⁺ + 2OH⁻ → Fe(OH)₂↓",
          "Fe³⁺ + OH⁻ → FeO + H⁺",
          "FeCl₃ + 3NaOH → FeNa₃ + 3HClO",
          "Fe³⁺ + 3OH⁻ → Fe(OH)₃↓ (reddish-brown)"
        ]
      },
      "ans": 3
    }
  ],
  "h12_b29_cu_complexes": [
    {
      "q": {
        "vi": "Khi nhỏ từ từ đến DƯ dung dịch NH₃ vào dung dịch CuSO₄ màu xanh lam nhạt ([Cu(H₂O)₆]²⁺), chuỗi hiện tượng chuẩn xác là:",
        "en": "Adding aqueous NH₃ dropwise to EXCESS into pale-blue CuSO₄ ([Cu(H₂O)₆]²⁺) shows:"
      },
      "options": {
        "vi": [
          "Tạo kết tủa đỏ gạch Cu₂O↓",
          "Mất màu hoàn toàn thành trong suốt",
          "Xuất hiện kết tủa xanh lam nhạt Cu(OH)₂↓ trước, rồi kết tủa tan hết khi NH₃ dư tạo dung dịch màu XANH LAM THẪM đặc trưng của phức [Cu(NH₃)₄(H₂O)₂]²⁺",
          "Chuyển ngay sang màu vàng lục không tạo kết tủa"
        ],
        "en": [
          "Forms brick-red Cu₂O↓",
          "Turns colorless",
          "Pale-blue Cu(OH)₂↓ precipitates first, then dissolves in excess NH₃ to form DEEP ROYAL-BLUE [Cu(NH₃)₄(H₂O)₂]²⁺",
          "Turns yellow-green with no precipitate"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Khi nhỏ dung dịch HCl đặc (nguồn phối tử Cl⁻ nồng độ cao) vào dung dịch CuSO₄ xanh lam, màu dung dịch biến đổi thế nào?",
        "en": "Adding conc. HCl (high [Cl⁻] ligand) to blue aqueous CuSO₄ shifts the solution color to:"
      },
      "options": {
        "vi": [
          "Xuất hiện kết tủa trắng CuCl₂ không tan",
          "Không đổi màu vì Cl⁻ không tạo phức với Cu²⁺",
          "Chuyển sang màu đỏ tía",
          "Chuyển từ xanh lam sang XANH LÁ CÂY → VÀNG CHANH do phản ứng thế phối tử tạo phức tứ diện [CuCl₄]²⁻"
        ],
        "en": [
          "White insoluble CuCl₂ precipitates",
          "No color change",
          "Turns crimson red",
          "Shifts from blue to GREEN → YELLOW via ligand exchange forming tetrahedral [CuCl₄]²⁻"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Khi pha loãng ống nghiệm chứa phức vàng/xanh lá [CuCl₄]²⁻ bằng cách thêm nhiều NƯỚC CẤT (ống đối chứng thuận nghịch), màu sắc sẽ:",
        "en": "Diluting the yellow-green [CuCl₄]²⁻ complex tube with ample DISTILLED WATER (reverse test) causes:"
      },
      "options": {
        "vi": [
          "Màu vàng/xanh lá chuyển NGƯỢC trở lại màu XANH LAM của phức aqua [Cu(H₂O)₆]²⁺, chứng tỏ phản ứng thế phối tử thuận nghịch!",
          "Tạo kết tủa kim loại đồng",
          "Chuyển sang màu nâu đỏ",
          "Giữ nguyên màu vàng chanh mãi mãi"
        ],
        "en": [
          "Reverts BACK from yellow-green to BLUE [Cu(H₂O)₆]²⁺, proving ligand exchange is reversible!",
          "Precipitates copper metal",
          "Turns reddish-brown",
          "Stays lemon-yellow permanently"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Dạng hình học của phức [Cu(H₂O)₆]²⁺ và phức [CuCl₄]²⁻ lần lượt là:",
        "en": "What are the coordination geometries of [Cu(H₂O)₆]²⁺ and [CuCl₄]²⁻ respectively?"
      },
      "options": {
        "vi": [
          "Cả hai đều là đường thẳng",
          "[Cu(H₂O)₆]²⁺: Bát diện (octahedral, số phối trí 6); [CuCl₄]²⁻: Tứ diện (tetrahedral, số phối trí 4)",
          "Cả hai đều là tam giác phẳng",
          "[Cu(H₂O)₆]²⁺: Tứ diện; [CuCl₄]²⁻: Bát diện"
        ],
        "en": [
          "Both linear",
          "[Cu(H₂O)₆]²⁺: Octahedral (CN = 6); [CuCl₄]²⁻: Tetrahedral (CN = 4)",
          "Both trigonal planar",
          "Tetrahedral / Octahedral"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Trong phức chất [Cu(NH₃)₄(H₂O)₂]²⁺, nguyên tử trung tâm và các phối tử (ligand) lần lượt là:",
        "en": "In [Cu(NH₃)₄(H₂O)₂]²⁺, identify the central metal ion and the ligands:"
      },
      "options": {
        "vi": [
          "Nguyên tử trung tâm: O ; Phối tử: NH₃",
          "Không có phối tử nào",
          "Nguyên tử trung tâm: ion Cu²⁺ ; Phối tử: 4 phân tử NH₃ và 2 phân tử H₂O",
          "Nguyên tử trung tâm: N ; Phối tử: Cu²⁺ và H₂O"
        ],
        "en": [
          "Central: O; Ligand: NH₃",
          "No ligands",
          "Central ion: Cu²⁺ ; Ligands: 4 NH₃ and 2 H₂O molecules",
          "Central: N; Ligands: Cu²⁺"
        ]
      },
      "ans": 2
    }
  ],
  "o2_kmno4": [
    {
      "q": {
        "vi": "Khi nhiệt phân KMnO₄ trong phòng thí nghiệm, khí thoát ra và phương pháp thu khí chuẩn là:",
        "en": "Which gas evolves upon heating KMnO₄ and how is it best collected?"
      },
      "options": {
        "vi": [
          "Khí CO₂ — thu qua dung dịch NaOH",
          "Khí Cl₂ — thu bằng đẩy nước lạnh",
          "Khí O₂ — thu bằng phương pháp đẩy nước (bình úp ngược trong chậu nước) hoặc đẩy không khí ngửa bình",
          "Khí H₂ — thu bằng đẩy không khí úp ngược bình"
        ],
        "en": [
          "CO₂ gas — through NaOH solution",
          "Cl₂ gas — over cold water",
          "O₂ gas — collected by downward displacement of water (inverted jar in water trough) or upward air displacement",
          "H₂ gas — downward air displacement"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Vì sao phải đặt một nhúm bông gần miệng ống nghiệm KMnO₄ và lắp ống nghiệm hơi chúc xuống?",
        "en": "Why place a loose cotton plug near the mouth of the KMnO₄ tube and tilt it slightly downward?"
      },
      "options": {
        "vi": [
          "Để làm tăng nhiệt độ phân hủy lên 1000 °C",
          "Để phản ứng với khí O₂ tạo màu xanh",
          "Để bịt kín không cho khí O₂ thoát ra ngoài",
          "Bông chặn bụi KMnO₄ bay sang ống dẫn khí; nghiêng chúc xuống tránh nước ngưng tụ chảy ngược làm vỡ đáy ống nóng"
        ],
        "en": [
          "To raise decomposition temp to 1000 °C",
          "To tint O₂ blue",
          "To trap O₂ inside",
          "Cotton blocks KMnO₄ dust; downward tilt stops condensed moisture from cracking the hot tube base"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Thao tác an toàn BẮT BUỘC khi kết thúc thí nghiệm điều chế O₂ thu bằng phương pháp đẩy nước là:",
        "en": "What safety step is MANDATORY when ending water-displacement O₂ collection?"
      },
      "options": {
        "vi": [
          "Rút ống dẫn khí ra khỏi chậu nước TRƯỚC rồi mới đậy nắp tắt đèn cồn để tránh nước hút ngược làm vỡ ống nghiệm nóng",
          "Tắt đèn cồn trước rồi giữ nguyên ống dẫn trong nước cho nguội",
          "Đổ nước lạnh trực tiếp lên ống nghiệm đang nóng",
          "Thổi tắt ngọn lửa đèn cồn thật mạnh"
        ],
        "en": [
          "Remove the delivery tube from the water trough FIRST before capping the spirit lamp to prevent suck-back",
          "Extinguish the lamp first while keeping the tube submerged",
          "Pour cold water over the hot tube",
          "Blow out the spirit lamp forcefully"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Hệ số cân bằng của phương trình 2KMnO₄ —(t°)→ K₂MnO₄ + MnO₂ + O₂↑ lần lượt là:",
        "en": "What are the balanced coefficients of 2KMnO₄ → K₂MnO₄ + MnO₂ + O₂↑?"
      },
      "options": {
        "vi": [
          "1, 1, 1, 1",
          "2, 1, 1, 1",
          "4, 2, 2, 1",
          "2, 2, 1, 1"
        ],
        "en": [
          "1, 1, 1, 1",
          "2, 1, 1, 1",
          "4, 2, 2, 1",
          "2, 2, 1, 1"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Thử khí thu được trong bình bằng que đóm còn tàn đỏ sẽ quan sát thấy:",
        "en": "Testing the collected gas with a glowing wooden splint shows:"
      },
      "options": {
        "vi": [
          "Tiếng nổ \"póp\" nhỏ đặc trưng của H₂",
          "Không thay đổi độ sáng tàn đỏ",
          "Que đóm bùng cháy sáng chói khẳng định khí O₂ tinh khiết",
          "Que đóm tắt ngay do CO₂"
        ],
        "en": [
          "A sharp squeaky pop of H₂",
          "No change in the ember",
          "The glowing splint bursts brightly into flame, confirming pure O₂",
          "The splint extinguishes immediately"
        ]
      },
      "ans": 2
    }
  ],
  "fe_o2_combustion": [
    {
      "q": {
        "vi": "Sản phẩm rắn màu nâu đen tạo thành khi đốt dây sắt xoắn trong bình khí O₂ là:",
        "en": "What dark solid product forms when coiled iron wire burns in pure O₂?"
      },
      "options": {
        "vi": [
          "Fe₃O₄ (iron(II,III) oxide)",
          "Fe(OH)₃",
          "FeS",
          "FeO tinh khiết"
        ],
        "en": [
          "Fe₃O₄ (iron(II,III) oxide)",
          "Fe(OH)₃",
          "FeS",
          "Pure FeO"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Lớp nước mỏng hoặc lớp cát mịn ở đáy bình khí O₂ có vai trò an toàn gì?",
        "en": "What safety function does the thin water or sand layer at the bottom of the O₂ jar serve?"
      },
      "options": {
        "vi": [
          "Hòa tan hết khí O₂ trong bình",
          "Tạo khí H₂ để tăng ngọn lửa",
          "Cung cấp xúc tác cho dây sắt cháy",
          "Hấp thụ nhiệt từ các hạt Fe₃O₄ nóng chảy rơi xuống, tránh làm nứt vỡ đáy bình thủy tinh"
        ],
        "en": [
          "Dissolves all O₂ gas",
          "Generates H₂ fuel",
          "Catalyzes iron ignition",
          "Absorbs heat from falling molten Fe₃O₄ droplets so the glass base does not crack"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Vì sao thường gắn một mẩu than gỗ nhỏ ở đầu dây sắt trước khi đốt trên đèn cồn rồi đưa vào bình O₂?",
        "en": "Why attach a small wood charcoal piece to the tip of the iron wire before lowering it into O₂?"
      },
      "options": {
        "vi": [
          "Than gỗ biến đổi Fe thành Cu",
          "Than gỗ ngăn không cho dây sắt tiếp xúc với O₂",
          "Than gỗ dễ bắt cháy trước trong O₂, cung cấp nhiệt độ cao mồi cho dây sắt cháy mãnh liệt",
          "Than gỗ hút ẩm làm mát dây sắt"
        ],
        "en": [
          "Charcoal converts Fe to Cu",
          "Charcoal blocks O₂ contact",
          "Charcoal ignites easily in O₂ and supplies intense heat to ignite the iron wire",
          "Charcoal cools the wire"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Hiện tượng đặc trưng khi dây sắt cháy trong bình khí O₂ là:",
        "en": "What is the signature observation of iron burning in pure O₂?"
      },
      "options": {
        "vi": [
          "Cháy với ngọn lửa màu xanh lam êm dịu",
          "Sắt nóng chảy im lặng không phát sáng",
          "Cháy sáng chói, không có ngọn lửa lớn nhưng bắn ra chùm tia lửa rực rỡ như pháo hoa",
          "Tạo khói dày màu tím đậm"
        ],
        "en": [
          "Calm blue flame",
          "Melts silently without glowing",
          "Burns intensely without a large flame, showering brilliant firework-like sparks",
          "Thick purple smoke"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Tổng hệ số tối giản của phương trình 3Fe + 2O₂ —(t°)→ Fe₃O₄ là:",
        "en": "What is the sum of lowest whole-number coefficients in 3Fe + 2O₂ → Fe₃O₄?"
      },
      "options": {
        "vi": [
          "6",
          "5",
          "7",
          "4"
        ],
        "en": [
          "6",
          "5",
          "7",
          "4"
        ]
      },
      "ans": 0
    }
  ],
  "water_electrolysis": [
    {
      "q": {
        "vi": "Trong bình điện phân nước Hofmann dùng dòng điện một chiều DC, tỉ lệ thể tích khí thu được ở cực âm (H₂) : cực dương (O₂) là:",
        "en": "In Hofmann water electrolysis using DC current, what is the cathode (H₂) to anode (O₂) gas volume ratio?"
      },
      "options": {
        "vi": [
          "3 : 1",
          "2 : 1",
          "1 : 1",
          "1 : 2"
        ],
        "en": [
          "3 : 1",
          "2 : 1",
          "1 : 1",
          "1 : 2"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Vì sao phải pha thêm một ít dung dịch H₂SO₄ loãng hoặc Na₂SO₄ vào nước cất trước khi điện phân?",
        "en": "Why add a small amount of dilute H₂SO₄ or Na₂SO₄ to distilled water before electrolysis?"
      },
      "options": {
        "vi": [
          "Để đổi công thức nước thành H₂O₂",
          "Để tạo ra khí Cl₂ ở cực dương",
          "Nước cất tinh khiết dẫn điện rất kém; thêm chất điện li giúp tăng mật độ ion để dòng điện chạy qua",
          "Để làm giảm tỉ lệ H₂ : O₂ xuống 1 : 1"
        ],
        "en": [
          "To turn water into H₂O₂",
          "To generate Cl₂ at the anode",
          "Pure distilled water conducts poorly; adding an electrolyte supplies ions for current flow",
          "To make the H₂:O₂ ratio 1:1"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Khi mở khóa nhánh cực dương (+) và thử bằng que đóm còn tàn đỏ, hiện tượng chứng minh khí O₂ là:",
        "en": "Opening the anode (+) stopcock onto a glowing splint confirms O₂ by:"
      },
      "options": {
        "vi": [
          "Nghe tiếng nổ \"póp\" kèm ngọn lửa xanh nhạt",
          "Làm quỳ tím ẩm hóa xanh",
          "Làm đục nước vôi trong",
          "Que đóm còn tàn đỏ bùng cháy sáng rực"
        ],
        "en": [
          "A squeaky pop with a pale blue flame",
          "Turning moist litmus blue",
          "Turning limewater milky",
          "Re-igniting the glowing splint brightly"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Khi mở khóa nhánh cực âm (−) và đưa que đóm đang cháy lại gần, hiện tượng đặc trưng của khí H₂ là:",
        "en": "Testing the cathode (−) gas with a burning splint confirms H₂ by:"
      },
      "options": {
        "vi": [
          "Cháy với ngọn lửa xanh nhạt và phát tiếng nổ nhỏ \"póp\"",
          "Tạo khói màu vàng lục",
          "Không cháy trong không khí",
          "Làm tắt phụt ngọn lửa ngay lập tức"
        ],
        "en": [
          "Burning with a pale blue flame and a small squeaky \"pop\"",
          "Emitting yellow-green smoke",
          "Not burning in air",
          "Extinguishing the flame immediately"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Phương trình hóa học của quá trình điện phân nước là:",
        "en": "What is the balanced equation for water electrolysis?"
      },
      "options": {
        "vi": [
          "H₂O —(đp)→ H₂↑ + O↑",
          "H₂O —(đp)→ H⁺ + OH⁻",
          "2H₂O —(đp)→ 2H₂↑ + O₂↑",
          "2H₂O —(đp)→ H₂↑ + 2O₂↑"
        ],
        "en": [
          "H₂O —(DC)→ H₂↑ + O↑",
          "H₂O —(DC)→ H⁺ + OH⁻",
          "2H₂O —(DC)→ 2H₂↑ + O₂↑",
          "2H₂O —(DC)→ H₂↑ + 2O₂↑"
        ]
      },
      "ans": 2
    }
  ],
  "sandbox": [
    {
      "q": {
        "vi": "Trong Phòng thí nghiệm tự do (Sandbox), thao tác chuẩn an toàn để bắt đầu đun nóng ống nghiệm bằng kẹp gỗ và đèn cồn là:",
        "en": "In the Free Sandbox lab, what is the proper safe sequence to heat a test tube with a wooden clamp and spirit lamp?"
      },
      "options": {
        "vi": [
          "Mở nắp đèn cồn, quẹt diêm châm bấc, kẹp ống ở vị trí 1/3 từ miệng rồi hơ đều thân ống qua ngọn lửa trước khi đun tập trung ở đáy",
          "Kẹp ngay sát đáy ống nghiệm rồi đốt trực tiếp",
          "Đun thẳng một điểm sát đáy khi chưa mở nắp đèn",
          "Nút cao su kín miệng ống trước khi đun chất lỏng"
        ],
        "en": [
          "Uncap lamp, strike match to light wick, clamp tube at 1/3 from mouth, and sweep evenly across the flame before heating bottom",
          "Clamp right at the bottom",
          "Heat one bottom spot while capped",
          "Tightly stopper liquid tube before heating"
        ]
      },
      "ans": 0
    },
    {
      "q": {
        "vi": "Để dẫn khí sinh ra từ ống nghiệm phản ứng sang sục vào ống nghiệm chứa dung dịch thử (như nước vôi trong hay nước Br₂), dụng cụ cần kéo ra là:",
        "en": "To channel evolved gas from a generator tube into a reagent test tube, which tool should you spawn?"
      },
      "options": {
        "vi": [
          "Thanh nam châm",
          "Nút cao su kèm ống dẫn khí (Delivery Tube)",
          "Mặt kính đồng hồ",
          "Kính lọc Cobalt"
        ],
        "en": [
          "Bar magnet",
          "Stoppered glass delivery tube",
          "Watch glass",
          "Cobalt filter glass"
        ]
      },
      "ans": 1
    },
    {
      "q": {
        "vi": "Cách cất gọn một dụng cụ hoặc lọ hóa chất bất kỳ trên bàn thí nghiệm trở về kho bên phải là:",
        "en": "How do you return any apparatus or reagent bottle from the bench back to the right warehouse?"
      },
      "options": {
        "vi": [
          "Tải lại trình duyệt nhiều lần",
          "Đóng nắp đèn cồn",
          "Kéo thực thể đó thả sang vùng Kho bên phải (khi hiện khung \"Thả vào đây để cất về kho\") hoặc nhấn nút Làm trống bàn",
          "Đập vỡ ống nghiệm trên bàn"
        ],
        "en": [
          "Reload browser repeatedly",
          "Cap the spirit lamp",
          "Drag the item over the right warehouse stow overlay (or click Clear Bench)",
          "Break the glass"
        ]
      },
      "ans": 2
    },
    {
      "q": {
        "vi": "Tính năng Lưu và Xuất/Nhập (.json) trong ChemLab Studio 2.5D giúp giáo viên và học sinh làm gì?",
        "en": "What does the Save & Export/Import (.json) feature in ChemLab Studio 2.5D allow teachers and students to do?"
      },
      "options": {
        "vi": [
          "Tự động giải hết các bài thi",
          "Gửi dữ liệu lên mạng xã hội",
          "Chỉ dùng để đổi màu nền màn hình",
          "Lưu bố cục thí nghiệm tự thiết kế vào \"Thí nghiệm của tôi\" và chia sẻ/tải lại kịch bản bài thực hành qua tệp .json độc lập"
        ],
        "en": [
          "Auto-solves exams",
          "Posts to social media",
          "Only changes background colors",
          "Save custom bench setups to \"My Experiments\" and share/reload lab scenarios via portable .json files"
        ]
      },
      "ans": 3
    },
    {
      "q": {
        "vi": "Khi chiếu mô phỏng lên máy chiếu trong phòng học nhiều ánh sáng ban ngày, nút nào trên thanh công cụ giúp tăng độ tương phản sắc nét nhất?",
        "en": "When projecting simulations in a bright sunlit classroom, which toolbar button maximizes contrast?"
      },
      "options": {
        "vi": [
          "Nút thu gọn cả hai bảng",
          "Nút chuyển giao diện \"☀️ Sáng (Lớp học)\" (Classroom Daylight Theme)",
          "Nút giảm tốc độ 0.5×",
          "Nút tắt âm thanh 🔇"
        ],
        "en": [
          "Collapse panels button",
          "The \"☀️ Daylight\" (Classroom Daylight Theme) toggle button",
          "0.5× speed button",
          "Mute sound button"
        ]
      },
      "ans": 1
    }
  ]
};

  function getQuizForExperiment(exp) {
    if (!exp) return QUIZZES.o2_kmno4;
    if (QUIZZES[exp.id]) return QUIZZES[exp.id];
    // Fallback for custom user-created sandbox experiments
    return QUIZZES.sandbox;
  }

  NS.QUIZZES = QUIZZES;
  NS.getQuizForExperiment = getQuizForExperiment;
})(window);
