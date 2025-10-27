// Design Devi Chat Application
const chatContainer = document.getElementById('chatContainer');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const loadingTemplate = document.getElementById('loadingTemplate');

// Configuration
const API_URL = 'http://localhost:54321/api/chat';
let conversationHistory = [];
let isProcessing = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  adjustTextareaHeight();
});

// Event Listeners
function setupEventListeners() {
  sendBtn.addEventListener('click', handleSend);

  userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  });

  userInput.addEventListener('input', adjustTextareaHeight);
}

// Auto-resize textarea
function adjustTextareaHeight() {
  userInput.style.height = 'auto';
  userInput.style.height = Math.min(userInput.scrollHeight, 120) + 'px';
}

// Handle send message
async function handleSend() {
  const message = userInput.value.trim();

  if (!message || isProcessing) return;

  // Add user message to UI
  addMessage(message, 'user');

  // Clear input
  userInput.value = '';
  adjustTextareaHeight();

  // Add to conversation history
  conversationHistory.push({ role: 'user', content: message });

  // Show loading indicator
  const loadingEl = showLoading();

  // Disable input
  isProcessing = true;
  sendBtn.disabled = true;
  userInput.disabled = true;

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: conversationHistory
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    // Remove loading indicator
    removeLoading(loadingEl);

    // Extract assistant message
    const assistantMessage = data.choices?.[0]?.message?.content ||
                            'The divine wisdom is momentarily clouded. Please try again.';

    // Add assistant message to UI
    addMessage(assistantMessage, 'assistant');

    // Add to conversation history
    conversationHistory.push({ role: 'assistant', content: assistantMessage });

  } catch (error) {
    console.error('Error:', error);
    removeLoading(loadingEl);
    addErrorMessage('The cosmic connection falters. Please ensure the server is running and try again.');
  } finally {
    // Re-enable input
    isProcessing = false;
    sendBtn.disabled = false;
    userInput.disabled = false;
    userInput.focus();
  }
}

// Add message to chat
function addMessage(content, role) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${role}`;

  const avatarDiv = document.createElement('div');
  avatarDiv.className = 'message-avatar';

  if (role === 'assistant') {
    const avatarImg = document.createElement('img');
    avatarImg.src = 'images/devi-avatar.svg';
    avatarImg.alt = 'Design Devi';
    avatarDiv.appendChild(avatarImg);
  } else {
    avatarDiv.textContent = 'You';
  }

  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';

  // Format the content (preserve line breaks)
  contentDiv.innerHTML = formatMessage(content);

  messageDiv.appendChild(avatarDiv);
  messageDiv.appendChild(contentDiv);

  chatContainer.appendChild(messageDiv);
  scrollToBottom();
}

// Format message content
function formatMessage(text) {
  // Convert line breaks to <br>
  let formatted = text.replace(/\n/g, '<br>');

  // Make text between ** bold
  formatted = formatted.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  // Make text between * italic
  formatted = formatted.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Convert numbered lists
  formatted = formatted.replace(/^(\d+\.)\s/gm, '<br>$1 ');

  // Convert bullet points
  formatted = formatted.replace(/^[-•]\s/gm, '<br>• ');

  return formatted;
}

// Show loading indicator
function showLoading() {
  const loadingEl = loadingTemplate.content.cloneNode(true).firstElementChild;
  chatContainer.appendChild(loadingEl);
  scrollToBottom();
  return chatContainer.lastElementChild;
}

// Remove loading indicator
function removeLoading(loadingEl) {
  if (loadingEl && loadingEl.parentNode) {
    loadingEl.remove();
  }
}

// Add error message
function addErrorMessage(message) {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;
  chatContainer.appendChild(errorDiv);
  scrollToBottom();
}

// Scroll to bottom of chat
function scrollToBottom() {
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Handle avatar fallback
document.getElementById('deviAvatar').addEventListener('error', function() {
  this.style.background = 'var(--primary-gradient)';
  this.style.display = 'flex';
  this.style.alignItems = 'center';
  this.style.justifyContent = 'center';
  this.innerHTML = '🕉️';
  this.style.fontSize = '2rem';
});
