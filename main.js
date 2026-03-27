/* ══════════════════════════════════════════
   DỮ LIỆU MÓN ĂN
   👉 Thêm món mới vào đây dễ dàng!

   Cấu trúc:
   {
     id: 'ten-khong-dau',
     cat: 'man' hoặc 'chay',
     name: 'Tên món',
     icon: '🍜',
     time: '30 phút',
     servings: '2–3 người',
     diff: 'Dễ / Trung bình / Khó',
     ingredients: ['nguyên liệu 1', ...],
     steps: ['bước 1', ...],
     tip: 'Mẹo nhỏ (không bắt buộc)'
   }
══════════════════════════════════════════ */
const RECIPES = [
  /* ───── MÓN MẶN ───── */
  {
    id: 'pho-bo',
    cat: 'man',
    name: 'Phở Bò',
    youtubeId: 'ZLRH_lVKhVM', // Video Phở Bò
    icon: '🍜',
    time: '8 giờ',
    servings: '4 người',
    diff: 'Trung bình',
    ingredients: [
      '1.5 kg xương bò ống', 
      '500 g thịt bò tái', 
      '300 g bánh phở tươi',
      '2 củ hành tây', 
      '1 nhánh gừng lớn', 
      '5 bông hoa hồi',
      '2 thanh quế', 
      '3 thảo quả', 
      '50 ml nước mắm ngon',
      'Muối, đường phèn', 
      'Hành lá, ngò rí, chanh, ớt',
    ],
    steps: [
      'Chần xương bò qua nước sôi 5 phút, đổ nước đi và rửa sạch.',
      'Nướng hành tây và gừng trực tiếp trên lửa, cạo sạch phần cháy.',
      'Rang thơm hoa hồi, quế, thảo quả trên chảo khô.',
      'Ninh xương với 4 lít nước trong 6–8 giờ, thỉnh thoảng hớt bọt.',
      'Nêm nước mắm, muối, đường phèn cho vừa miệng.',
      'Xếp bánh phở, thịt bò vào bát, chan nước dùng đang sôi.'
    ],
    tip: 'Bí quyết nước dùng trong: chần xương kỹ và luôn giữ lửa liu riu.'
  },
  {
    id: 'bun-bo',
    cat: 'man',
    name: 'Bún Bò Huế',
    youtubeId: '5XJL6T7ofDs', // Video Bún Bò
    icon: '🥣',
    time: '3 giờ',
    servings: '4 người',
    diff: 'Trung bình',
    ingredients: [
      '1 kg xương heo + bò', 
      '400 g thịt bò bắp', 
      '300 g bún tươi',
      '2 cây sả', 
      '3 thìa mắm ruốc Huế',
      'Ớt bột, hành lá', 
      'Gia vị',
    ],
    steps: [
      'Ninh xương với sả đập dập.',
      'Hòa mắm ruốc với nước ấm, lấy nước trong đổ vào nồi.',
      'Phi thơm sả ớt bột rồi cho vào nồi nước dùng.',
      'Thái thịt bò bắp, xếp lên bún và chan nước dùng.',
    ],
    tip: 'Mắm ruốc là hồn của bún bò Huế — đừng thay thế bằng nước mắm thường.',
  },
{
    id: 'canh-chua',
    cat: 'man',
    name: 'Canh Chua Cá Lóc',
    youtubeId: 'uq4XzvL2SW0',
    icon: '🐟',
    time: '30 phút',
    servings: '4 người',
    diff: 'Dễ',
    ingredients: [
      '1 con cá lóc (~700 g)',
      '3 quả cà chua chín',
      '200 g đậu bắp',
      '100 g giá đỗ',
      '3 múi me chín',
      '100 g dứa thái lát',
      'Rau ngổ, ngò om',
      'Nước mắm, đường, muối',
    ],
    steps: [
      'Nấu me với 1.5 lít nước cho tan, gạn lấy nước chua bỏ hạt.',
      'Đun sôi nước me, cho cà chua và dứa vào nấu 5 phút.',
      'Thêm cá lóc đã làm sạch và cắt khúc vào nồi.',
      'Đun 8–10 phút, thêm đậu bắp và giá đỗ vào cuối.',
      'Nêm nước mắm, đường, muối — giữ vị chua ngọt mặn hài hoà.',
      'Tắt bếp, thêm rau ngổ và ngò om thái nhỏ.',
    ],
    tip: 'Cho cá vào khi nước đã sôi để cá không bị tanh và giữ miếng cá nguyên vẹn.',
  },

  {
    id: 'com-tam',
    cat: 'man',
    name: 'Cơm Tấm Sườn Bì Chả',
    youtubeId: 'h__kLq8NG2I',
    icon: '🍚',
    time: '1.5 giờ',
    servings: '4 người',
    diff: 'Dễ',
    ingredients: [
      '400 g cơm tấm (gạo nát)',
      '4 miếng sườn non',
      '200 g bì heo',
      '200 g chả trứng hấp',
      'Hành tỏi, sả, nước mắm, đường',
      'Nước mắm pha: 3 thìa nước mắm + 2 thìa đường + 1 thìa chanh + tỏi ớt',
      'Dưa cải muối, hành phi, mỡ hành',
    ],
    steps: [
      'Ướp sườn với tỏi, nước mắm, đường, sả băm nhỏ, 30 phút.',
      'Nướng hoặc chiên sườn vàng đều hai mặt, bên trong chín mềm.',
      'Trụng bì heo chín, thái sợi mỏng, trộn với thính gạo rang và hành tỏi phi.',
      'Hấp chả trứng 20 phút cho chín đều, thái miếng.',
      'Nấu cơm tấm dẻo, không quá nhão.',
      'Pha nước mắm ngọt chua, nêm vừa khẩu vị.',
      'Bày cơm ra đĩa, xếp sườn bì chả lên, rưới mỡ hành và hành phi.',
    ],
  },

  {
    id: 'goi-cuon',
    cat: 'man',
    name: 'Gỏi Cuốn Tôm Thịt',
    youtubeId: 'LJ_3BeqH63w',
    icon: '🌯',
    time: '25 phút',
    servings: '2–3 người',
    diff: 'Dễ',
    ingredients: [
      '8 tờ bánh tráng (22 cm)',
      '200 g tôm sú luộc bóc vỏ',
      '150 g thịt ba chỉ luộc thái lát',
      '100 g bún sợi nhỏ',
      'Xà lách, húng quế, giá đỗ',
      'Nước chấm: 3 thìa tương hoisin + 2 thìa đậu phộng rang + 1 thìa tương ớt',
    ],
    steps: [
      'Luộc tôm và thịt chín, để nguội. Bún trần qua nước sôi, để ráo.',
      'Nhúng nhanh bánh tráng vào nước ấm khoảng 5 giây, trải ra thớt.',
      'Xếp xà lách, bún, thịt lên phần dưới bánh.',
      'Đặt 2–3 con tôm nằm ngang ở đầu bánh, thêm húng quế và giá.',
      'Gập hai cạnh trái phải vào rồi cuộn chặt từ dưới lên.',
      'Pha nước chấm: trộn hoisin với đậu phộng giã nhỏ và tương ớt.',
    ],
tip: 'Nhúng bánh tráng đủ mềm nhưng đừng để quá ướt, cuốn sẽ bị nhão.',
  },
  /* ───── MÓN CHAY ───── */
  {
    id: 'bun-rieu-chay',
    cat: 'chay',
    name: 'Bún Riêu Chay',
    youtubeId:'wOsJSAkxo1U',
    icon: '🍵',
    time: '45 phút',
    servings: '3–4 người',
    diff: 'Trung bình',
    ingredients: [
      '300 g bún tươi',
      '200 g đậu hũ non',
      '3 quả cà chua chín',
      '50 g mộc nhĩ ngâm nở',
      '2 thìa tương đậu đỏ',
      '1 thìa dầu màu điều (hoặc dầu ăn)',
      '2 tàu hũ chiên vàng',
      'Rau sống: xà lách, giá, húng quế, bắp chuối bào',
      'Tương, muối, đường',
    ],
    steps: [
      'Đun 1.5 lít nước, cho cà chua thái múi cau vào nấu cho mềm.',
      'Tán nhuyễn đậu hũ non với mộc nhĩ băm nhỏ, nêm muối nhạt.',
      'Thả từng muỗng đậu hũ vào nồi nước đang sôi, đừng khuấy.',
      'Cho tương đậu đỏ và dầu màu điều vào, đun sêm lại.',
      'Thêm tàu hũ chiên cắt miếng vào, nêm muối đường vừa ăn.',
      'Chan lên bún đã trần. Dùng kèm rau sống và tương ớt.',
    ],
    tip: 'Đậu hũ non tán mịn, khi thả vào nước sôi sẽ đóng thành từng viên mềm mịn rất ngon.',
  },
  {
    id: 'canh-rau-ngot',
    cat: 'chay',
    name: 'Canh Rau Ngót Đậu Hũ',
    youtubeId:'Txza69g0UEY',
    icon: '🥬',
    time: '20 phút',
    servings: '3–4 người',
    diff: 'Dễ',
    ingredients: [
      '2 bó rau ngót',
      '2 bìa đậu hũ cứng',
      '3 cây nấm đông cô ngâm nở',
      '2 nhánh tỏi',
      '1 thìa nước tương',
      'Muối, tiêu, dầu ăn',
    ],
    steps: [
      'Nhặt rau ngót lấy lá, rửa sạch.',
      'Đậu hũ cắt vuông nhỏ, chiên vàng qua với ít dầu.',
      'Phi thơm tỏi băm trong dầu, cho nấm đông cô thái lát vào xào.',
      'Thêm 1 lít nước, đun sôi.',
      'Cho rau ngót và đậu hũ vào, đun 3–4 phút.',
      'Nêm nước tương, muối, tiêu vừa ăn. Không đun quá lâu rau sẽ vàng.',
    ],
    tip: 'Rau ngót chỉ cần vài phút là chín — nấu quá lâu mất màu xanh và mất vị ngọt tự nhiên.',
  },

  {
    id: 'kho-nam-cu',
    cat: 'chay',
    name: 'Nấm kho Rau Củ',
    youtubeId:'bjg77hKXwbQ',
    icon: '🍄',
    time: '20 phút',
    servings: '2–3 người',
    diff: 'Dễ',
    ingredients: [
      '400 g nấm tươi ',
      '1 củ cà rốt',
      '2 bìa đậu hủ',
      '1 bắp ngô non',
      '3 nhánh tỏi',
      '2 thìa nước tương',
      '1 thìa dầu hào chay',
      'Dầu ăn, tiêu, hành lá',
    ],
    steps: [
      'Rửa và để ráo nấm. Thái cà rốt và bắp non thành lát xiên.',
      'Phi thơm tỏi.',
      'Cho cà rốt và bắp non vào xào trước 3 phút.',
      'Thêm nấm và đậu hủ, xào lửa to 3–4 phút.',
      'Nêm nước tương, dầu hào chay, tiêu. Rắc hành lá khi tắt bếp.',
    ],
    tip: 'Xào lửa to và đảo nhanh tay để rau vẫn giòn và giữ màu đẹp.',
  },

{
  id: 'bun-bo-chay',
  cat: 'chay',
  name: 'Bún bò chay',
  youtubeId:'DT_X1nun2CY',
  icon: '🍜',
  time: '45 phút',
  servings: '2–3 người',
  diff: 'Trung bình',
  ingredients: [
    '200g bún tươi',
    '200g đậu hũ',
    '100g nấm rơm hoặc nấm đông cô',
    '1 cây sả',
    '1 muỗng canh sa tế chay',
    '1 muỗng cà phê ớt bột',
    '1 muỗng canh nước tương',
    '1/2 muỗng cà phê muối',
    '1/2 muỗng cà phê đường',
    '1 lít nước dùng rau củ (cà rốt, củ cải trắng)',
    'Rau ăn kèm: rau muống bào, giá, bắp chuối',
    'Hành boa rô (hành lá chay)',
    'Dầu ăn',
  ],
  steps: [
    'Đậu hũ cắt miếng vừa ăn, chiên vàng.',
    'Nấm rửa sạch, cắt vừa ăn.',
    'Sả băm nhỏ, phi thơm với dầu và hành boa rô.',
    'Cho sa tế chay và ớt bột vào xào cho dậy mùi.',
    'Cho nấm vào xào sơ, nêm nước tương, muối, đường.',
    'Đổ nước dùng rau củ vào, nấu sôi khoảng 10–15 phút.',
    'Cho đậu hũ chiên vào nồi, nấu thêm 5 phút cho thấm.',
    'Trụng bún qua nước sôi, cho vào tô.',
    'Chan nước dùng và topping lên trên.',
    'Ăn kèm rau sống và thêm sa tế nếu thích cay.',
  ],
  tip: 'Thêm chút dầu màu điều để nước dùng có màu đẹp giống bún bò Huế.',
},

  /* ───── MÓN HÀN (Đã sửa cat thành 'Han Quoc') ───── */
 /* ───── MÓN HÀH ───── */
  {
    id: 'Jajangmyeon',
     cat: 'hanquoc',
     name: 'Jajangmyeon( Mì Tương Đen ) ',
     youtubeId:'Ob7XceOWRSg',
     icon: '🍜',
     time: '45 phút',
     servings: '2–3 người',
     diff: 'Trung bình',
     ingredients: [
      'nguyên liệu Mì: 2 vắt mì sợi to (loại chuyên làm Jajangmyeon hoặc mì Udon).',
      'Sốt đậu đen: 3-4 muỗng canh sốt tương đen Hàn Quốc (Chunjang).',
      'Thịt: 200g thịt ba chỉ hoặc thịt nạc vai heo (thái hạt lựu).',
      'Rau củ (thái hạt lựu): 1 củ khoai tây, 1/2 củ hành tây, 1/2 quả bí ngòi, 1/4 cây bắp cải.',
      'Gia vị: 1 muỗng đường, 1 muỗng dầu hào, một ít gừng băm.',
      'Chất làm đặc: 2 muỗng bột năng (hoặc bột bắp) hòa tan với 3 muỗng nước.',
      'Ăn kèm: Củ cải vàng muối, dưa leo thái sợi.',
    ],
     steps: [
      'Xào tương đen với 2 muỗng dầu trong 2–3 phút, múc ra riêng.',
      'Xào thịt đến khi săn lại.',
      'Cho khoai tây và cà rốt vào xào trước, sau đó thêm hành tây (và bí ngòi).',
      'Cho tương đen đã xào vào, thêm nước, nêm đường + nước tương, đun 8–10 phút.',
      'Hòa bột bắp với nước, đổ vào khuấy cho sốt sánh.',
      'Luộc mì, xả nước lạnh, để ráo.',
      'Cho mì ra tô, chan sốt lên, ăn kèm dưa leo hoặc kimchi nếu thích.',
       ],
     tip: 'Để ăn Jajangmyeon ngon hơn: trộn đều mì với sốt khi còn nóng, ăn kèm kimchi và dưa leo để đỡ ngấy, thêm chút dầu mè hoặc tỏi phi cho thơm, và nên ăn ngay sau khi nấu để giữ độ sánh và hương vị chuẩn ',
  },
{
    
     id: 'tteokbokki',
     cat: 'hanquoc',
     name: 'Tteokbokki (Bánh Gạo Cay)',
     youtubeId:'8OsmwaNG5eI',
     icon: '🥘',
     time: '20 phút',
     servings: '2–3 người',
     diff: 'Dễ',
     ingredients: [
          '500g bánh gạo thỏi',
          '2 miếng chả cá Hàn Quốc (Eomuk)',
          '1/2 củ hành tây',
          '2 cây hành lá',
          '3 muỗng canh tương ớt Gochujang',
          '1 muỗng canh ớt bột Hàn Quốc',
          '1 muỗng canh đường',
          '1 muỗng canh nước mắm hoặc nước tương',
          '500ml nước dùng cá bào hoặc nước lọc',
     ],
     steps: [
          'Ngâm bánh gạo trong nước lạnh khoảng 10 phút cho mềm rồi vớt ra để ráo.',
          'Cắt chả cá, hành tây thành miếng vừa ăn, hành lá cắt khúc.',
          'Hòa tan tương ớt, ớt bột, đường, nước mắm vào bát nước dùng rồi đun sôi trên chảo.',
          'Cho bánh gạo và hành tây vào chảo nước sốt, nấu ở lửa trung bình cho đến khi bánh gạo mềm và nước sốt bắt đầu sệt lại.',
'Thêm chả cá và hành lá vào đảo đều khoảng 2-3 phút, nêm nếm lại cho vừa vị rồi tắt bếp.',
     ],
     tip: 'Bạn có thể thêm phô mai Mozzarella lên trên hoặc ăn kèm trứng luộc để món ăn thêm béo ngậy và hấp dẫn.',


  },
  {
     id: 'doenjang-jjigae',
     cat: 'hanquoc',
     name: 'Doenjang-jjigae (Canh Đậu Tương)',
     youtubeId:'hJD3KCfeOII',
     icon: '🍲',
     time: '25 phút',
     servings: '2–3 người',
     diff: 'Trung bình',
     ingredients: [
          '3 muỗng canh tương đậu Hàn Quốc (Doenjang)',
          '200g đậu phụ trắng (cắt khối vuông)',
          '100g thịt ba chỉ thái mỏng hoặc hải sản (tôm, nghêu)',
          '1 củ khoai tây, 1/2 củ hành tây',
          '1/2 quả bí ngòi, 50g nấm kim châm hoặc nấm hương',
          '1 quả ớt xanh, 1 cây hành lá',
          '600ml nước dùng cá cơm hoặc nước vo gạo',
          '1 muỗng cà phê tỏi băm, 1/2 muỗng cà phê bột ớt',
     ],
     steps: [
          'Sơ chế rau củ: Khoai tây, hành tây, bí ngòi cắt miếng vừa ăn; hành lá và ớt cắt lát.',
          'Xào sơ thịt ba chỉ (hoặc hải sản) với một chút tỏi băm cho thơm.',
          'Đổ nước dùng vào nồi, đun sôi rồi cho khoai tây và hành tây vào nấu trước khoảng 5 phút.',
          'Lấy rây lọc tương đậu vào nồi nước dùng để nước canh được mịn, thêm bột ớt và tỏi băm.',
          'Cho bí ngòi, nấm và đậu phụ vào nấu thêm 5-7 phút cho đến khi tất cả nguyên liệu chín mềm.',
          'Cuối cùng cho hành lá, ớt vào, nêm nếm lại cho vừa miệng rồi tắt bếp.',
     ],
     tip: 'Dùng nước vo gạo thay cho nước lọc sẽ giúp nước canh đậm đà, sánh quyện và khử mùi tanh của tương đậu tốt hơn.',

  },
  {
     id: 'gimbap',
     cat: 'hanquoc',
     name: 'Gimbap (Cơm Cuộn Rong Biển)',
     youtubeId:'CUw0ZjXHHqY',
     icon: '🍱',
     time: '45 phút',
     servings: '2–3 người',
     diff: 'Trung bình',
     ingredients: [
          '4-5 lá rong biển khô (loại dành cho cuộn cơm)',
          '2 bát cơm trắng dẻo',
          '2 quả trứng gà',
          '3 cây xúc xích hoặc giò chả',
          '1 củ cà rốt, 1 quả dưa chuột',
          '100g củ cải muối vàng Hàn Quốc',
          '100g rau bina (rau chân vịt)',
          'Gia vị: Dầu mè, hạt mè rang, muối',
     ],
     steps: [
          'Trộn cơm còn nóng với 1 muỗng cà phê dầu mè, 1/2 muỗng cà phê muối và mè rang, để nguội bớt.',
          'Đánh tan trứng, chiên lớp mỏng rồi cắt sợi dài. Cà rốt, dưa chuột, xúc xích, củ cải muối cũng cắt sợi dài tương ứng.',
'Chần sơ rau bina với nước sôi, vớt ra xả nước lạnh rồi trộn với một chút muối và dầu mè.',
          'Trải lá rong biển lên mành tre, dàn đều một lớp cơm mỏng (chừa khoảng 2cm ở mép trên).',
          'Xếp lần lượt trứng, xúc xích, cà rốt, dưa chuột, củ cải và rau bina vào giữa lớp cơm.',
          'Dùng mành tre cuộn chặt tay để các nguyên liệu kết dính, sau đó thoa một lớp dầu mè lên bề mặt cuộn cơm.',
          'Dùng dao sắc (có thoa chút dầu mè) cắt cuộn cơm thành các khoanh tròn dày khoảng 1.5 - 2cm.',
     ],
     tip: 'Để cơm không bị dính vào tay khi dàn, bạn có thể thoa một chút dầu mè hoặc làm ướt nhẹ các đầu ngón tay.',
},
{
     id: 'sundae',
     cat: 'hanquoc',
     name: 'Sundae (Dồi Lợn)',
     youtubeId:'QjO9LstVu5A',
     icon: '🪵',
     time: '90 phút',
     servings: '3–4 người',
     diff: 'Khó',
     ingredients: [
          '500g lòng non hoặc đại tràng lợn',
          '200g miến khô',
          '200ml tiết lợn tươi',
          '100g gạo nếp',
          '50g lá hẹ, 1 củ hành tây',
          'Gia vị: Gừng băm, tỏi băm, muối, tiêu, dầu mè, bột tía tô (tùy chọn)',
          'Rượu trắng và muối hạt để khử mùi lòng',
     ],
     steps: [
          'Làm sạch lòng lợn với muối, gừng và rượu trắng cả trong lẫn ngoài để khử mùi hôi, sau đó rửa lại nhiều lần với nước sạch.',
          'Ngâm gạo nếp khoảng 2 tiếng rồi nấu chín thành xôi. Miến ngâm nở, chần sơ qua nước sôi rồi cắt khúc nhỏ khoảng 1-2cm.',
          'Băm nhỏ hành tây, lá hẹ. Trộn đều miến, xôi, hành tây, lá hẹ với tiết lợn và các gia vị (muối, tiêu, tỏi, gừng).',
          'Dùng phễu nhồi hỗn hợp nhân vào lòng lợn. Lưu ý không nhồi quá chặt để tránh lòng bị bục khi hấp.',
          'Dùng dây thực phẩm buộc cố định hai đầu và chia thành từng đoạn dài khoảng 20-30cm.',
          'Cho dồi vào xửng hấp khoảng 30-40 phút. Trong khi hấp, dùng tăm nhọn đâm nhẹ vào thân dồi để thoát hơi, tránh bị vỡ.',
          'Khi dồi chín, lấy ra để nguội bớt, thoa một lớp dầu mè lên bề mặt cho bóng mượt rồi cắt miếng vừa ăn.',
     ],
     tip: 'Sundae ngon nhất khi ăn kèm với gan lợn hấp, muối tiêu trộn bột ớt hoặc chấm cùng nước sốt của bánh gạo cay (Tteokbokki).',
},
/* ───── BÁNH ───── */
{
  id: 'tiramisu',
  cat: 'banh',
  name: 'Tiramisu',
  youtubeId:'Q8w_DyPZscU',
  icon: '🍰',
  time: '4 giờ',
  servings: '4–6 người',
  diff: 'Trung bình',
  ingredients: [
    '200g bánh ladyfinger',
    '250g mascarpone',
    '2 quả trứng',
    '50g đường',
    '200ml cà phê đen',
    'Bột cacao',
  ],
  steps: [
    'Đánh lòng đỏ trứng với đường đến khi bông.',
    'Trộn mascarpone vào hỗn hợp.',
    'Nhúng bánh vào cà phê nhanh tay.',
    'Xếp lớp bánh và kem xen kẽ.',
    'Rắc cacao lên trên và để lạnh 3–4 giờ.',
  ],
  tip: 'Không nhúng bánh quá lâu sẽ bị nhão.',
},
{
  id: 'croissant',
  cat: 'banh',
  name: 'Bánh Sừng Trâu',
  youtubeId:'JlQSevPvMIE',
  icon: '🥐',
  time: '3 giờ',
  servings: '4 người',
  diff: 'Khó',
  ingredients: [
    '300g bột mì',
    '200g bơ lạt',
    '50g đường',
    '5g men nở',
    '150ml sữa',
    '1 quả trứng',
  ],
  steps: [
    'Nhào bột với sữa, đường và men.',
    'Ủ bột 1 giờ cho nở.',
    'Cán bột và gấp với bơ nhiều lần.',
    'Tạo hình sừng trâu.',
    'Nướng 180°C trong 15–20 phút.',
  ],
  tip: 'Cán bột nhiều lớp giúp bánh xốp giòn chuẩn.',
},
{
  id: 'banh-flan',
  cat: 'banh',
  name: 'Bánh Flan',
  youtubeId:'7BH3AOCe_EA',
  icon: '🍮',
  time: '60 phút',
  servings: '4 người',
  diff: 'Dễ',
  ingredients: [
    '4 quả trứng',
    '500ml sữa tươi',
    '100g đường',
    '1 ống vani',
  ],
  steps: [
    'Đun đường làm caramel.',
    'Đánh trứng với sữa và vani.',
    'Lọc hỗn hợp cho mịn.',
    'Đổ vào khuôn, hấp 30–40 phút.',
  ],
  tip: 'Hấp lửa nhỏ để bánh mịn không rỗ.',
},
{
  id: 'pancake',
  cat: 'banh',
  name: 'Bánh Pancake',
  youtubeId:'m-kGekw-Gwg',
  icon: '🥞',
  time: '20 phút',
  servings: '2 người',
  diff: 'Dễ',
  ingredients: [
    '200g bột mì',
    '2 quả trứng',
    '200ml sữa',
    '2 thìa đường',
    '1 thìa bơ',
  ],
  steps: [
    'Trộn bột mì, trứng, sữa và đường.',
    'Đun nóng chảo với bơ.',
    'Đổ bột vào chiên vàng hai mặt.',
    'Ăn kèm mật ong hoặc trái cây.',
  ],
  tip: 'Chiên lửa nhỏ để bánh chín đều.',
},
{
  id: 'banh-bong-lan',
  cat: 'banh',
  name: 'Bánh Bông Lan',
  youtubeId:'_yvK-iASddo',
  icon: '🎂',
  time: '45 phút',
  servings: '4–6 người',
  diff: 'Trung bình',
  ingredients: [
    '4 quả trứng',
    '120g đường',
    '120g bột mì',
    '30ml dầu ăn',
    '1 ống vani',
  ],
  steps: [
    'Đánh trứng với đường đến bông.',
    'Trộn bột mì nhẹ tay.',
    'Thêm dầu và vani.',
    'Đổ khuôn và nướng 170°C trong 30 phút.',
  ],
  tip: 'Không mở lò khi đang nướng bánh.',
},
/* ───── THỨC UỐNG ───── */
{
     id: 'ca-phe-muoi',
     cat: 'nuoc',
     name: 'Cà Phê Muối',
     youtubeId:'5fakDw5WZvM',
     icon: '☕',
     time: '10 phút',
     servings: '1 người',
     diff: 'Dễ',
     ingredients: [
          '25g bột cà phê nguyên chất (pha phin)',
          '20ml sữa đặc',
          '50ml kem béo thực vật (Rich’s)',
          '2g muối tinh',
          'Đá viên',
     ],
     steps: [
          'Pha cà phê bằng phin với khoảng 80ml nước nóng để lấy nước cốt đậm đặc.',
          'Cho kem béo và muối vào bát, dùng máy đánh trứng cầm tay đánh bông nhẹ cho đến khi hỗn hợp hơi sệt lại.',
          'Cho sữa đặc vào ly, sau đó rót nước cốt cà phê vào khuấy đều.',
          'Cho đá vào gần đầy ly, sau đó nhẹ nhàng rót lớp kem muối lên trên cùng.',
     ],
     tip: 'Đừng đánh kem quá cứng, kem hơi lỏng một chút khi hòa quyện với cà phê sẽ tạo độ ngậy tốt hơn.',
},
{
     id: 'tra-mang-cau',
     cat: 'nuoc',
     name: 'Trà Mãng Cầu Tươi',
     youtubeId:'sBFIRaYUkYw',
     icon: '🍹',
     time: '15 phút',
     servings: '1–2 người',
     diff: 'Dễ',
     ingredients: [
          '150g mãng cầu xiêm tươi',
          '150ml cốt trà lài hoặc trà xanh',
          '30ml nước đường (đường phèn càng tốt)',
          '10ml nước cốt tắc (quất)',
          'Đá viên',
     ],
     steps: [
          'Mãng cầu bỏ hạt, ướp với một ít đường trong 10-15 phút để ra nước và giữ màu trắng.',
          'Cho trà lài, nước đường, nước tắc và một nửa phần thịt mãng cầu vào bình lắc (shaker).',
          'Thêm đá viên và lắc mạnh tay để các nguyên liệu hòa quyện và tạo bọt.',
          'Rót ra ly, cho phần thịt mãng cầu còn lại lên trên cùng để trang trí.',
     ],
     tip: 'Ướp mãng cầu với đường cát trắng trước khi pha sẽ giúp miếng mãng cầu dai, ngọt và không bị thâm.',
},

{
     id: 'tra-olong-nhan',
     cat: 'nuoc',
     name: 'Trà Ô Long Nhãn',
     youtubeId:'D0yYfkASPYw',
     icon: '🍹',
     time: '20 phút',
     servings: '1–2 người',
     diff: 'Dễ',
     ingredients: [
          '5g trà Ô Long (hoặc 1 túi lọc trà Ô Long)',
          '150ml nước sôi (khoảng 90-95°C)',
          '100g nhãn tươi (bóc vỏ, bỏ hạt) hoặc nhãn ngâm đóng hộp',
          '20ml nước đường hoặc mật ong',
          '10ml nước cốt tắc (tùy chọn để tăng vị thanh)',
          'Đá viên',
          'Topping tùy chọn: Hạt sen nấu chín, khúc bạch hoặc trân bâu trắng',
     ],
     steps: [
          'Ủ trà Ô Long với 150ml nước sôi trong khoảng 10 phút để lấy nước cốt, sau đó lọc bỏ bã trà và để nguội bớt.',
'Nếu dùng nhãn tươi, bạn bóc vỏ, tách hạt khéo léo để lấy phần thịt nhãn nguyên vẹn. Nếu dùng nhãn hộp, bạn lấy cả phần quả và một ít nước siro nhãn.',
          'Cho nước cốt trà, nước đường (hoặc siro nhãn), nước cốt tắc vào bình lắc (shaker) hoặc ly lớn.',
          'Thêm đá viên vào và lắc đều (hoặc khuấy mạnh) để hòa quyện hương vị và tạo độ lạnh sâu.',
          'Rót trà ra ly, cho phần thịt nhãn lên trên cùng. Thêm các loại topping như hạt sen nếu thích.',
     ],
     tip: 'Để món trà thơm ngon chuẩn vị, bạn nên chọn loại trà Ô Long có hương lan hoặc trà Ô Long tứ quý. Nếu dùng nhãn tươi, hãy ướp nhãn với một chút đường trước 15 phút để miếng nhãn giòn và đậm vị hơn.',
},
{
     id: 'hong-tra-sua',
     cat: 'nuoc',
     name: 'Hồng Trà Sữa Truyền Thống',
     youtubeId:'EaVi3HxCwpg',
     icon: '🧋',
     time: '20 phút',
     servings: '1 người',
     diff: 'Dễ',
     ingredients: [
          '15g hồng trà (trà đen)',
          '150ml nước nóng (90-95°C)',
          '30g bột sữa (hoặc 40ml sữa đặc)',
          '20ml nước đường',
          'Đá viên',
          'Topping: Trân châu đen hoặc trân châu trắng'
     ],
     steps: [
          'Ủ hồng trà với nước nóng trong khoảng 10-15 phút để lấy nước cốt đậm vị.',
          'Lọc bỏ bã trà, cho bột sữa vào khuấy tan hoàn toàn khi trà còn nóng.',
          'Thêm nước đường và đá viên vào bình lắc (shaker), lắc mạnh để tạo độ lạnh và lớp bọt mỏng.',
          'Cho trân châu vào ly, rót trà sữa vào và thưởng thức.',
     ],
     tip: 'Nên dùng bột sữa chuyên dụng thay cho sữa đặc nếu muốn vị trà nổi bật và thanh thoát hơn.',
}
,
];
/* ══════════════════════════════════════════
   LOGIC XỬ LÝ VIDEO & HIỂN THỊ
══════════════════════════════════════════ */
let currentCat = null;

const catNames = { man: 'Món Mặn', chay: 'Món Chay', hanquoc: 'Món Hàn', nuoc: 'Món Nước', banh: 'Món Bánh' };
const catLabels = { man: 'Mặn', chay: 'Chay', hanquoc: 'Món Hàn', nuoc: 'Nước', banh: 'Bánh' };

function init() {
    // Giữ nguyên logic đếm món của bạn
    const cats = ['man', 'chay', 'han', 'banh', 'nuoc'];
    cats.forEach(c => {
        const count = RECIPES.filter(r => r.cat === c).length;
        const el = document.getElementById(`${c}-count`);
        if(el) el.textContent = count + ' món';
    });
}

function showWelcome() {
    document.getElementById('welcome').style.display = 'flex';
    document.getElementById('list-screen').style.display = 'none';
    document.getElementById('detail-screen').style.display = 'none';
    window.scrollTo(0, 0);
}

function showList(cat) {
    currentCat = cat;
    const recipes = RECIPES.filter(r => r.cat === cat);
    document.getElementById('welcome').style.display = 'none';
    document.getElementById('list-screen').style.display = 'block';
    document.getElementById('detail-screen').style.display = 'none';
    document.getElementById('list-title-text').textContent = catNames[cat];

    const grid = document.getElementById('recipe-list-grid');
    grid.innerHTML = recipes.map(r => `
        <div class="recipe-item" onclick="showDetail('${r.id}')">
            <div class="ri-icon">${r.icon}</div>
            <div class="ri-name">${r.name}</div>
            <div class="ri-meta">
                <span>⏱ ${r.time}</span>
                <span>👥 ${r.servings}</span>
            </div>
            <div><span class="tag-badge ${r.cat}-tag">${catLabels[r.cat]}</span></div>
        </div>
    `).join('');
    window.scrollTo(0, 0);
}

// ══ CHỈNH SỬA CHÍNH TẠI HÀM NÀY ══
function showDetail(id) {
    const r = RECIPES.find(x => x.id === id);
    if (!r) return;

    document.getElementById('list-screen').style.display = 'none';
    document.getElementById('detail-screen').style.display = 'block';
    document.getElementById('detail-title').textContent = r.name;
    document.getElementById('detail-icon').textContent = r.icon;
    document.getElementById('breadcrumb-cat').textContent = catNames[r.cat];
    document.getElementById('breadcrumb-recipe').textContent = r.name;

    const ingredients = r.ingredients.map(i => `<div class="ing-item"><div class="ing-dot"></div>${i}</div>`).join('');
    const steps = r.steps.map((s, i) => `
        <div class="step-row">
            <div class="step-num">${(i + 1).toString().padStart(2, '0')}</div>
            <div class="step-text">${s}</div>
        </div>
    `).join('');

    const tipHtml = r.tip ? `<div class="section-heading">💡 Mẹo nhỏ</div><div class="tip-box">${r.tip}</div>` : '';

    // Tạo cấu trúc 2 cột bên trong detail-body
    document.getElementById('detail-body').innerHTML = `
        <div class="recipe-container">
            <div class="recipe-info-col">
                <div class="detail-meta-row">
                    <div class="dm-item"><span class="dm-label">Thời gian</span><span class="dm-value">⏱ ${r.time}</span></div>
                    <div class="dm-item"><span class="dm-label">Khẩu phần</span><span class="dm-value">👥 ${r.servings}</span></div>
                    <div class="dm-item"><span class="dm-label">Độ khó</span><span class="dm-value">📊 ${r.diff}</span></div>
                </div>

                <div class="section-heading">🧺 Nguyên liệu</div>
                <div class="ing-grid">${ingredients}</div>

                <div class="section-heading">👩‍🍳 Cách chế biến</div>
                <div class="steps-list">${steps}</div>
                ${tipHtml}
            </div>

            <div class="recipe-video-col">
                <div class="video-sticky-wrapper">
                    <div class="section-heading">📺 Video hướng dẫn</div>
                    <div class="video-responsive">
                        <iframe 
                            src="https://www.youtube.com/embed/${r.youtubeId || 'dQw4w9WgXcQ'}" 
                            title="YouTube video player" 
                            frameborder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowfullscreen>
                        </iframe>
                    </div>
                    <p style="margin-top:15px; font-size:0.9em; color:#666; font-style:italic;">
                        * Vừa xem video vừa thực hiện các bước bên cạnh để món ăn ngon hơn!
                    </p>
                </div>
            </div>
        </div>
    `;
    window.scrollTo(0, 0);
}

function backToList() { showList(currentCat); }
init();