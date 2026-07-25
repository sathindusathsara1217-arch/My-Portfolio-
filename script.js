document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('chatbot-toggle-btn');
  const closeBtn = document.getElementById('chatbot-close-btn');
  const chatWindow = document.getElementById('chatbot-window');
  const sendBtn = document.getElementById('chatbot-send-btn');
  const inputField = document.getElementById('chatbot-input');
  const messagesContainer = document.getElementById('chatbot-messages');

  // Toggle Chatbot Window
  toggleBtn.addEventListener('click', () => {
    chatWindow.classList.toggle('hidden');
  });

  closeBtn.addEventListener('click', () => {
    chatWindow.classList.add('hidden');
  });

  // Send Message Function
  function sendMessage() {
    const text = inputField.value.trim();
    if (text === '') return;

    // Display User Message
    appendMessage(text, 'user');
    inputField.value = '';

    // Bot Response Logic
    setTimeout(() => {
      let botReply = "ස්තූතියි! මම ඉක්මනින්ම ඔබට පිළිතුරක් දෙන්නම්.";
      const msg = text.toLowerCase();

      if (msg.includes('hi') || msg.includes('hello') || msg.includes('හලෝ')) {
        botReply = "හෙලෝ! මට ඔබට කොහොමද උදව් කරන්න පුළුවන්?";
      } else if (msg.includes('project') || msg.includes('ප්‍රොජෙක්ට්')) {
        botReply = "මගේ Projects පිළිබඳ විස්තර Portfolio එකේ Projects Section එකෙන් බලන්න පුළුවන්!";
      } else if (msg.includes('contact') || msg.includes('සම්බන්ධ')) {
        botReply = "ඔබට පහළ තියෙන Contact Form එකෙන් හෝ Email එකෙන් මාව සම්බන්ධ කරගන්න පුළුවන්.";
      } else if (msg.includes('skill')) {
        botReply = "මගේ තාක්ෂණික කුසලතා (Skills) Skills Section එකේ දක්වා ඇත.";
      }

      appendMessage(botReply, 'bot');
    }, 600);
  }

  function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender);
    msgDiv.textContent = text;
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  sendBtn.addEventListener('click', sendMessage);
  inputField.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
});
