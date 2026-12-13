// ============================================================
//  画面まわり（チャット欄に吹き出しを足すだけ）
// ============================================================

const eliza = new Eliza(SCRIPT);
const $log = document.getElementById('log');
const $form = document.getElementById('form');
const $input = document.getElementById('inp');

document.title = SCRIPT.title;
document.getElementById('title').textContent = SCRIPT.title;
$input.placeholder = SCRIPT.placeholder || '';

// 吹き出しを1つ足す。who は 'me'（自分）か 'bot'（イライザ）
function addMessage(who, text) {
  const div = document.createElement('div');
  div.className = 'msg ' + who;
  const name = document.createElement('span');
  name.className = 'who';
  name.textContent = who === 'me' ? 'あなた' : 'イライザ';
  div.append(name, text);            // textContent 相当なので HTML は解釈されない
  $log.appendChild(div);
  $log.scrollTop = $log.scrollHeight;
}

function start() {
  $log.innerHTML = '';
  eliza.reset();
  addMessage('bot', SCRIPT.greeting);
}

$form.addEventListener('submit', e => {
  e.preventDefault();
  const text = $input.value.trim();
  if (!text) return;
  $input.value = '';
  addMessage('me', text);
  addMessage('bot', eliza.respond(text));
});

document.getElementById('resetBtn').addEventListener('click', start);
start();
