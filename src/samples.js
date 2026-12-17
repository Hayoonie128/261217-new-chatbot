export const scenarios = [
  {
    id: 'instructions',
    label: '작업 지시 이해 · Hiểu chỉ thị',
    input: '포장하기 전에 불량품부터 빼 주세요.',
    meaning: 'Hãy tách sản phẩm lỗi ra trước khi đóng gói.',
    steps: ['불량품 빼기 · Tách sản phẩm lỗi', '포장하기 · Đóng gói'],
    reply: '불량품을 먼저 빼고 포장하면 될까요?',
    translation: 'Em tách sản phẩm lỗi trước rồi đóng gói, đúng không ạ?',
    answer: '불량품 là sản phẩm lỗi, 빼다 là lấy ra. -기 전에 nghĩa là trước khi làm gì.\nVí dụ: 포장하기 전에 확인하세요. — Hãy kiểm tra trước khi đóng gói.',
    quiz: {
      topic: 'Thứ tự thao tác', question: 'Theo “포장하기 전에 불량품부터 빼 주세요”, cần làm gì trước?',
      correct: 'Tách sản phẩm lỗi', wrong1: 'Đóng gói', wrong2: 'Chuyển máy',
      explanation: '부터 đánh dấu việc cần làm trước, ở đây là tách sản phẩm lỗi.',
    },
  },
  {
    id: 'clarify',
    label: '다시 묻기 · Hỏi lại',
    input: '이 작업이 끝나면 저쪽으로 옮겨 주세요.',
    meaning: 'Làm xong việc này thì chuyển sang phía bên kia nhé.',
    note: '‘저쪽’ chỉ một hướng chung. Hãy xác nhận vị trí cụ thể.',
    reply: '어디로 옮겨 놓으면 될까요?',
    translation: 'Em nên chuyển đến đâu ạ?',
    answer: '옮기다 là di chuyển. 어디로 hỏi về nơi cần chuyển đến. -으면 될까요? dùng để hỏi xác nhận một cách lịch sự.\nVí dụ: 여기로 옮기면 될까요? — Em chuyển đến đây được không ạ?',
    quiz: {
      topic: 'Hỏi lại', question: 'Để xác nhận vị trí khi nghe “저쪽”, em hỏi thế nào?',
      correct: '어디로 옮겨 놓으면 될까요?', wrong1: '언제 시작하면 될까요?', wrong2: '몇 개예요?',
      explanation: '어디로 nghĩa là đến đâu.',
    },
  },
  {
    id: 'report',
    label: '문제 알리기 · Báo sự cố',
    input: 'Máy số 2 phát ra tiếng kêu lạ.',
    reply: '반장님, 2번 기계에서 평소와 다른 소리가 납니다. 확인해 주시겠어요?',
    translation: 'Tổ trưởng ơi, máy số 2 phát ra tiếng khác thường. Anh/chị kiểm tra giúp em được không ạ?',
    answer: '기계 là máy móc. 소리가 나다 là phát ra âm thanh.\n-아/어 주시겠어요? dùng khi lịch sự nhờ người khác giúp.\nVí dụ: 확인해 주시겠어요? — Anh/chị kiểm tra giúp em được không ạ?\nThử báo lại khi tiếng kêu phát ra từ máy số 3.',
    quiz: {
      topic: 'Báo sự cố', question: '“평소와 다른 소리” nghĩa là gì?',
      correct: 'Âm thanh khác thường', wrong1: 'Mùi lạ', wrong2: 'Ánh sáng yếu',
      explanation: '소리 là âm thanh, 평소와 다른 là khác với bình thường.',
    },
  },
]

function normalize(value) {
  return value.normalize('NFC').trim().toLowerCase().replace(/[.?!。]+$/, '').replace(/\s+/g, ' ')
}

export function findSample(text) {
  const key = normalize(text)
  return scenarios.find(sample =>
    [sample.input, sample.reply, sample.translation, sample.meaning].filter(Boolean).some(value => normalize(value) === key)
  )
}
