const dialog = document.querySelector('dialog')
const week = document.querySelector('#week')
const exercise = document.querySelector('#exercise')
const storageKey = 'ban-tho.quiz.v1'
const day = 86400000
let weeks = {}
let items, index, score

export function monday(now = Date.now()) {
  const date = new Date(now + 9 * 3600000)
  date.setUTCHours(0, 0, 0, 0)
  return date.getTime() - ((date.getUTCDay() + 6) % 7) * day
}

function readWeeks() {
  try {
    weeks = JSON.parse(localStorage.getItem(storageKey)) ?? weeks
  } catch {
    // Keep session data when storage is unavailable.
  }
}

export function saveQuiz(item) {
  readWeeks()
  const list = weeks[monday()] ??= []
  if (!list.some(entry => entry.question === item.question)) list.push(item)
  try {
    localStorage.setItem(storageKey, JSON.stringify(weeks))
    return ''
  } catch {
    return 'Bài ôn chỉ được giữ đến khi tải lại trang.'
  }
}

function add(tag, text, action) {
  const element = document.createElement(tag)
  element.textContent = text
  if (action) element.onclick = action
  exercise.append(element)
  return element
}

function start() {
  items = weeks[week.value] || []
  index = score = 0
  exercise.replaceChildren()
  document.querySelector('#topics').textContent = [...new Set(items.map(item => item.topic))].join(' · ')
  if (!items.length) {
    add('p', 'Tuần này chưa có bài ôn. Hãy gửi một câu hỏi để tạo câu trắc nghiệm đầu tiên nhé!')
    add('button', 'Về trò chuyện', () => dialog.close())
    return
  }
  renderQuestion()
}

function renderQuestion() {
  exercise.replaceChildren()
  if (index === items.length) {
    add('h3', 'Bạn trả lời đúng ' + score + '/' + items.length + ' câu!')
    add('button', 'Làm lại', start)
    return
  }
  const item = items[index]
  add('b', 'Câu ' + (index + 1) + '/' + items.length)
  add('h3', item.question)
  const choices = [item.wrong1, item.wrong2]
  choices.splice(Math.floor(Math.random() * 3), 0, item.correct)
  for (const choice of choices) {
    const button = add('button', choice, () => {
      for (const option of exercise.querySelectorAll('button')) {
        option.disabled = true
        if (option.textContent === item.correct) option.className = 'correct'
      }
      const right = choice === item.correct
      if (right) score++
      else button.className = 'wrong'
      add('p', (right ? 'Chính xác! ' : 'Đáp án đúng là “' + item.correct + '”. ') + item.explanation)
      add('button', index + 1 === items.length ? 'Xem kết quả' : 'Câu tiếp theo', () => {
        index++
        renderQuestion()
      }).focus()
    })
  }
}

document.querySelector('#review').onclick = () => {
  readWeeks()
  const current = monday()
  const format = time => new Date(time).toLocaleDateString('vi-VN', { timeZone: 'UTC' })
  week.replaceChildren()
  for (const time of [current, ...Object.keys(weeks).map(Number).filter(t => t !== current).sort((a,b) => b-a)]) {
    week.add(new Option(format(time) + ' – ' + format(time + 6 * day), time))
  }
  start()
  dialog.showModal()
}
week.onchange = start
document.querySelector('#close').onclick = () => dialog.close()
