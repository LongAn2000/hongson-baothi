// Toàn bộ nội dung thiệp. Đường dẫn ảnh tính từ thư mục public/.
// Thiệp Hồng Sơn & Bảo Thi (thông tin lấy từ thiệp cinelove của hai bạn):
// tiệc cưới 16:00 Thứ Bảy 02.01.2027, lễ thành hôn 11:00 Chủ Nhật 03.01.2027 (tức 26/11 năm Bính Ngọ) tại tư gia nhà trai.

export const couple = {
  groom: 'Hồng Sơn',
  bride: 'Bảo Thi',
  groomFull: 'Nguyễn Chí Hồng Sơn',
  brideFull: 'Bạch Mai Thi',
  hashtag: '#HongSonCuoiBaoThi',
  // Chữ viết tắt dưới "Save the date" ở trang bìa.
  monogram: ['S', 'T'],
};

// Giờ tiệc cưới (giờ trên thư mời), có múi giờ +07:00. Lịch "đếm ngược" tự tính từ ngày này.
export const weddingDate = '2027-01-02T16:00:00+07:00';

export const dateLabel = {
  weekday: 'Thứ Bảy',
  day: '02',
  month: '01',
  year: '2027',
};

export const meta = {
  title: 'Hồng Sơn & Bảo Thi — 02.01.2027',
  description: 'Thiệp cưới của Hồng Sơn và Bảo Thi. Tiệc cưới 16:00 Thứ Bảy 02.01.2027, lễ thành hôn 11:00 Chủ Nhật 03.01.2027 tại tư gia nhà trai, xóm Mới, xã Phú Cát, Hà Nội.',
};

export const hero = {
  photo: 'photos/hero.webp',
  invite: 'mời bạn đến với đám cưới của',
};

// Để trống src thì không hiện nút nhạc (giống mẫu). Ví dụ: src: 'music.mp3' (đặt file trong public/).
export const music = { src: 'music/nhac-nen.mp3', title: 'Bài Này Không Để Đi Diễn' };

export const gallery = {
  eyebrow: 'Album',
  title: 'Cuộn phim của tụi mình',
  note: 'Mấy tấm tụi mình ưng nhất, gửi bạn xem trước nè.',
  hint: 'vuốt sang phải để xem tiếp',
  shots: Array.from({ length: 10 }, (_, i) => ({
    src: `photos/gallery-${String(i + 1).padStart(2, '0')}.webp`,
    alt: `Ảnh của Hồng Sơn và Bảo Thi ${i + 1}`,
  })),
};

export const puzzle = {
  title: 'Ghép hai đứa lại nha',
  prompt: 'Kéo mảnh bên phải cho khớp vào mảnh bên trái',
  done: 'Khớp rồi! Thông tin lễ cưới mở ngay bên dưới nha.',
  locked: 'Ghép hai mảnh ảnh phía trên để mở phần này nha',
  // Một tấm ảnh cắt đôi ở giữa hai người (scripts/prepare-photos.py in ra ba giá trị này).
  // tab = mảnh phải có tai lồi sang trái ('left') hay mảnh trái có tai lồi sang phải ('right'),
  // ratio = cao/rộng của mảnh phải, left = bề ngang mảnh trái so với mảnh phải.
  tab: 'left',
  ratio: 1.066,
  left: 0.697,
  pieces: [
    { src: 'photos/puzzle-left.webp', alt: 'Chú rể' },
    { src: 'photos/puzzle-right.webp', alt: 'Cô dâu' },
  ],
};

export const calendar = {
  headHand: 'lịch của tụi mình',
  photos: ['photos/cal-photo-1.webp', 'photos/cal-photo-2.webp'],
  notes: { countdown: 'đếm ngược nè!', twoDays: 'còn 2 ngày', oneNight: 'còn 1 đêm nữa thôi', wedding: 'here come the bride' },
};

export const families = [
  {
    side: 'Nhà trai',
    people: [
      { role: 'Ông', name: 'Nguyễn Chí Quyền' },
      { role: 'Bà', name: 'Hoàng Thị Tuyết' },
    ],
  },
  {
    side: 'Nhà gái',
    people: [
      { role: 'Ông', name: 'Bạch Ngọc Hải' },
      { role: 'Bà', name: 'Nguyễn Thị Thư' },
    ],
  },
];

// Các buổi tiệc, mỗi buổi một khối giống nhau (tiêu đề, địa điểm, giờ, địa chỉ, bản đồ).
// hall để trống thì không hiện dòng giờ. sessions: { <time>: '<dòng giờ khác>' } — link thiệp thêm ?time=<time> thì hiện dòng giờ đó thay cho hall.
export const venues = [
  {
    title: 'Tiệc cưới',
    name: 'Tư gia nhà trai',
    hall: 'Thứ Bảy 02.01.2027 · 16:00',
    lunar: 'Tức ngày 25 tháng 11 năm Bính Ngọ',
    address: 'Xóm Mới, xã Phú Cát, TP Hà Nội',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=T%E1%BA%A1p+ho%C3%A1+H%C6%B0ng+Nhung%2C+x%C3%B3m+M%E1%BB%9Bi%2C+Ph%C3%BA+C%C3%A1t%2C+H%C3%A0+N%E1%BB%99i',
    note: 'Tới sớm một chút để còn kịp chụp hình với tụi mình nha.',
    illustration: 'art/venue.webp',
  },
  {
    title: 'Lễ thành hôn',
    name: 'Tư gia nhà trai',
    hall: 'Chủ Nhật 03.01.2027 · 11:00',
    lunar: 'Tức ngày 26 tháng 11 năm Bính Ngọ',
    address: 'Xóm Mới, xã Phú Cát, TP Hà Nội',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=T%E1%BA%A1p+ho%C3%A1+H%C6%B0ng+Nhung%2C+x%C3%B3m+M%E1%BB%9Bi%2C+Ph%C3%BA+C%C3%A1t%2C+H%C3%A0+N%E1%BB%99i',
    illustration: 'art/venue.webp',
  },
  {
    title: 'Nhà gái',
    name: 'Tư gia nhà gái',
    note: 'Hữu duyên nên nghĩa vợ chồng, trăm năm giữ trọn tấm lòng cùng nhau',
    address: 'Thôn Om Làng, xã Cao Dương, tỉnh Phú Thọ',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gara+%C3%B4+t%C3%B4+Du+Qu%C3%A1ch%2C+Cao+D%C6%B0%C6%A1ng%2C+Ph%C3%BA+Th%E1%BB%8D',
    illustration: 'art/venue.webp',
  },
];

export const agenda = {
  eyebrow: 'Agenda',
  hint: 'vuốt sang phải để xem tiếp',
  likeHint: 'chạm vào ảnh để thả tim',
  // Thêm một buổi { id: 'intimate', ... } nếu muốn có tiệc riêng chỉ hiện với khách được đánh dấu intimate
  // (cần sheetEndpoint + link ?to=slug).
  parties: [
    {
      id: 'main',
      tab: 'Tiệc cưới',
      title: 'Tiệc cưới sẽ diễn ra như vầy',
      start: '16:00',
      end: '19:30',
      items: [
        { time: '16:00', title: 'Đón khách', photo: 'photos/agenda-04.webp', alt: '' },
        { time: '16:30', title: 'Làm lễ', photo: 'photos/agenda-05.webp', alt: '' },
        { time: '17:00', title: 'Dùng tiệc', photo: 'photos/agenda-06.webp', alt: '' },
        { time: '17:45', title: 'Game & quẩy', photo: 'photos/agenda-07.webp', alt: '' },
      ],
    },
  ],
};

export const dresscode = {
  title: 'Đừng quan trọng màu sắc hay phong cách',
  note: 'Hãy cùng nhau lên ảnh thật đẹp 🩲👙',
  // Các khung lật lần lượt như ảnh gif, mỗi khung hiện frameMs mili giây.
  frames: ['photos/pose-1.webp', 'photos/pose-2.webp', 'photos/pose-3.webp'],
  frameMs: 600,
};

export const rsvp = {
  title: 'Bạn tới với tụi mình nha?',
  note: 'Nhắn giùm tụi mình một tiếng để còn chuẩn bị chỗ ngồi thật đẹp cho bạn.',
  attending: {
    intimate: 'Bạn sẽ có mặt cùng chúng mình từ chiều chứ?',
    general: 'Bạn sẽ có mặt cùng chúng mình chứ?',
    yes: 'Có chứ, tui tới!',
    no: 'Tiếc quá, tui bận mất rồi',
  },
  companions: {
    question: 'Bạn có đi cùng người thương không? Nếu có, hãy cho bọn mình biết để người thương cũng sẽ được đón chào chu đáo nhé 🎀',
    none: 'Tui đi một mình',
    max: 4,
    namesLabel: 'Tên người đi cùng',
    namesPlaceholder: 'Ví dụ: Ngọc Anh, Minh Thư',
  },
  message: {
    label: 'Nhắn cho tụi mình một câu nha',
    placeholder: 'Chúc hai đứa cưới xong vẫn còn thương nhau nhiều như vậy…',
  },
  closing: 'Nếu có câu hỏi hoặc cần trợ giúp, đừng ngại nhắn cho cô dâu chú rể nhé 🎀 Luôn có mặt 💓',
  successTitle: 'Nhận được rồi nè!',
  successNote: 'Cảm ơn bạn thiệt nhiều. Tụi mình sẽ giữ sẵn một chỗ ngồi xinh xinh cho bạn.',
};

export const thankYou = {
  lead: 'Hẹn gặp bạn ở đám cưới, nhớ đói bụng sẵn nha!',
  sign: 'Thương nhiều, Hồng Sơn & Bảo Thi',
  // Hai ảnh tròn chú rể, cô dâu (scripts/prepare-photos.py, bảng STICKERS). Có tranh chibi thì đặt chibi: 'art/draw/chibi.webp'.
  chibi: '',
  humans: ['photos/human-1.webp', 'photos/human-2.webp'],
  pets: [],
  petsCaption: '',
};

// URL Google Apps Script nhận RSVP (POST JSON) và tra khách theo ?to=slug (GET).
// Để trống: câu trả lời chỉ lưu trong localStorage của trình duyệt khách.
export const sheetEndpoint = 'https://script.google.com/macros/s/AKfycbyqWv3EiTIQTtkLVP53EsQn3w0b9xQ-CBs_TJsIIzkRnSRFHpdcARIfFhQonciu1PFI/exec';
