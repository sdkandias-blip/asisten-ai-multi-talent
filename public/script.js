const chatContainer = document.getElementById('chatContainer');
const chatForm = document.getElementById('chatForm');
const userInput = document.getElementById('userInput');
const errorMessage = document.getElementById('errorMessage');
const themeToggle = document.getElementById('themeToggle');

const storageKey = 'geminiChatHistory';
const themeKey = 'geminiChatTheme';
let conversation = [];
let isSending = false;

init();

function init() {
  loadTheme();
  loadHistory();
  chatForm.addEventListener('submit', handleSubmit);
  themeToggle.addEventListener('click', toggleTheme);
}

function loadTheme() {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = 'Light Mode';
  } else {
    document.body.classList.remove('dark-mode');
    themeToggle.textContent = 'Dark Mode';
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-mode');
  themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  localStorage.setItem(themeKey, isDark ? 'dark' : 'light');
}

function loadHistory() {
  const saved = localStorage.getItem(storageKey);
  if (saved) {
    try {
      conversation = JSON.parse(saved);
      conversation.forEach((message) => appendMessage(message, false));
      scrollToBottom();
    } catch (error) {
      console.warn('Gagal memuat riwayat obrolan:', error);
      conversation = [];
    }
  }
}

function saveHistory() {
  localStorage.setItem(storageKey, JSON.stringify(conversation));
}

function createMessageBubble(message, isTyping = false) {
  const wrapper = document.createElement('div');
  wrapper.className = `message ${message.role}${message.role === 'model' && isTyping ? ' typing' : ''}`;

  const label = document.createElement('span');
  label.className = 'bubble-label';
  label.textContent = message.role === 'user' ? 'Anda' : 'Gemini';

  const textElement = document.createElement('p');
  textElement.textContent = message.text;

  wrapper.appendChild(label);
  wrapper.appendChild(textElement);

  if (message.role === 'model' && isTyping) {
    const typing = document.createElement('div');
    typing.className = 'typing-dots';
    typing.innerHTML = '<span></span><span></span><span></span>';
    wrapper.appendChild(typing);
  }

  return wrapper;
}

function appendMessage(message, save = true) {
  const bubble = createMessageBubble(message);
  chatContainer.appendChild(bubble);
  if (save) {
    conversation.push(message);
    saveHistory();
  }
  scrollToBottom();
}

function scrollToBottom() {
  requestAnimationFrame(() => {
    chatContainer.scrollTop = chatContainer.scrollHeight;
  });
}

function setError(text) {
  errorMessage.textContent = text;
  errorMessage.classList.remove('hidden');
}

function clearError() {
  errorMessage.textContent = '';
  errorMessage.classList.add('hidden');
}

async function handleSubmit(event) {
  event.preventDefault();
  clearError();

  const text = userInput.value.trim();
  if (!text || isSending) return;

  const userMessage = { role: 'user', text };
  appendMessage(userMessage);
  userInput.value = '';
  userInput.focus();

  const typingBubble = createMessageBubble({ role: 'model', text: 'Thinking...' }, true);
  chatContainer.appendChild(typingBubble);
  scrollToBottom();
  isSending = true;

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ conversation })
    });

    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      throw new Error(body.error || 'Gagal memanggil API.');
    }

    const data = await response.json();
    const botText = data.result || 'Maaf, terjadi kesalahan saat memproses jawaban.';
    chatContainer.removeChild(typingBubble);
    appendMessage({ role: 'model', text: botText });
  } catch (error) {
    chatContainer.removeChild(typingBubble);
    setError(error.message || 'Terjadi kesalahan jaringan. Silakan coba lagi.');
  } finally {
    isSending = false;
  }
}
