import { scenarios, findSample } from './samples.js'
import { saveQuiz } from './quiz.js'
import '@fontsource-variable/nunito'
import './style.css'

const form = document.querySelector('form')
const input = document.querySelector('textarea')
const choices = document.querySelectorAll('#examples button')
function selectMode(mode) {
  for (const button of choices) button.setAttribute('aria-pressed', String(button.dataset.mode === mode))
  document.querySelector('#warning').hidden = mode !== 'report'
}

for (const button of choices) {
  button.onclick = () => {
    const mode = button.dataset.mode
    selectMode(mode)
    input.value = scenarios.find(item => item.id === mode).input
    input.focus()
  }
}

const status = document.querySelector('#status')
const welcome = document.querySelector('#welcome')
const messages = document.querySelector('#messages')


function append(parent, tag, text) {
  const element = document.createElement(tag)
  element.textContent = text
  parent.append(element)
  return element
}

const practice = document.querySelector('#practice-dialog')
document.querySelector('#practice').onclick = () => {
  const unmount = mountWorkplacePractice(document.querySelector('#practice-content'))
  practice.addEventListener('close', unmount, { once: true })
  practice.showModal()
}
document.querySelector('#close-practice').onclick = () => practice.close()

function showReply(data) {
  const card = append(messages, 'article', '')
  renderScenario(card, data, false)
  const details = append(card, 'details', '')
  append(details, 'summary', '문형 · 어휘 · Mẫu câu và từ vựng')
  append(details, 'p', data.answer)
  card.scrollIntoView({ block: 'start' })
}

document.querySelector('#reset').onclick = () => {
  stopSpeech()
  selectMode(null)
  messages.replaceChildren()
  welcome.hidden = false
  input.value = ''
  status.textContent = ''
}

input.onkeydown = event => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault()
    form.requestSubmit()
  }
}

form.onsubmit = event => {
  event.preventDefault()
  const content = input.value.trim()
  if (!content) return

  input.blur()
  welcome.hidden = true
  const bubble = append(messages, 'p', '')
  bubble.className = 'user'
  append(bubble, 'small', '나 · Tôi')
  bubble.append(content)
  input.value = ''
  status.textContent = ''
  const sample = findSample(content)
  if (!sample) {
    selectMode(null)
    const notice = append(messages, 'article', '')
    append(notice, 'b', '데모에 없는 문장입니다.')
    append(notice, 'p', 'Bản demo chưa có câu trả lời cho câu này. Chọn một trong ba tình huống bên dưới rồi bấm Gửi để thử câu mẫu nhé.')
    notice.scrollIntoView({ block: 'nearest' })
    return
  }
  selectMode(sample.id)
  showReply(sample)
  status.textContent = saveQuiz(sample.quiz)
}

let currentSpeech

function stopSpeech() {
  if (!currentSpeech) return
  currentSpeech.onerror = null
  window.speechSynthesis.cancel()
  currentSpeech = null
}

function listenSlowly(text, feedback) {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    feedback.textContent = 'Trình duyệt này chưa hỗ trợ đọc thành tiếng.'
    return
  }
  stopSpeech()
  const speech = new SpeechSynthesisUtterance(text)
  speech.lang = 'ko-KR'
  speech.rate = 0.8
  const voice = speechSynthesis.getVoices().find(v => /^ko(?:[-_]|$)/i.test(v.lang))
  if (voice) speech.voice = voice
  speech.onerror = () => {
    feedback.textContent = 'Chưa phát được giọng tiếng Hàn trên thiết bị này.'
  }
  feedback.textContent = ''
  currentSpeech = speech
  speechSynthesis.speak(speech)
}

function renderScenario(card, scenario, practiceMode) {
  card.replaceChildren()
  if (practiceMode) {
    append(card, 'h3', '상황 · Tình huống')
    append(card, 'p', scenario.input)
    if (scenario.id === 'report') {
      const warning = document.querySelector('#warning').cloneNode(true)
      warning.removeAttribute('id')
      warning.hidden = false
      card.append(warning)
    }
  }
  if (scenario.meaning) {
    append(card, 'b', '베트남어 뜻 · Nghĩa tiếng Việt')
    append(card, 'p', scenario.meaning)
  }
  if (scenario.note) append(card, 'p', scenario.note).className = 'note'
  if (scenario.steps) {
    append(card, 'h3', '작업 순서 · Thứ tự thao tác')
    const list = append(card, 'ol', '')
    for (const step of scenario.steps) append(list, 'li', step)
  }
  append(card, 'h3', '이렇게 말해 보세요 · Em có thể nói')
  const korean = append(card, 'p', scenario.reply)
  korean.lang = 'ko'
  append(card, 'p', scenario.translation)
  const actions = append(card, 'div', '')
  actions.className = 'actions'
  const listen = append(actions, 'button', '천천히 듣기 · Nghe chậm')
  const copy = append(actions, 'button', '복사 · Sao chép')
  listen.type = copy.type = 'button'
  const feedback = append(card, 'div', '')
  feedback.setAttribute('role', 'status')
  listen.onclick = () => listenSlowly(scenario.reply, feedback)
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(scenario.reply)
      feedback.textContent = '복사했어요 · Đã sao chép.'
    } catch {
      window.getSelection()?.selectAllChildren(korean)
      feedback.textContent = 'Em có thể bôi đen câu tiếng Hàn để sao chép.'
    }
  }
}

export function mountWorkplacePractice(container) {
  const picker = append(container, 'select', '')
  picker.setAttribute('aria-label', '연습 상황 선택 · Chọn tình huống luyện tập')
  for (const scenario of scenarios) append(picker, 'option', scenario.label).value = scenario.id
  const card = append(container, 'article', '')
  function refresh() {
    stopSpeech()
    renderScenario(card, scenarios.find(item => item.id === picker.value), true)
  }
  picker.addEventListener('change', refresh)
  refresh()
  return () => {
    stopSpeech()
    picker.removeEventListener('change', refresh)
    container.replaceChildren()
  }
}
