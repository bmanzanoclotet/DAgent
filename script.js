document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chatBox');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const resetBtn = document.getElementById('resetBtn'); // Get reference to the new reset button in the sidebar
    // Generate a unique session ID
    let sessionId = localStorage.getItem('chatSessionId');
    if (!sessionId) {
        sessionId = crypto.randomUUID();
        localStorage.setItem('chatSessionId', sessionId);
    }

    // Replace with your actual n8n webhook URL or API endpoint
    const N8N_API_ENDPOINT = 'http://localhost:5678/webhook/e5616171-e3b5-4c39-81d4-67409f9fa60a/chat'; 
    // The user mentioned they will upload the backend to Render, so this is a placeholder.
    // For local testing, ensure your n8n instance is running and accessible.
    // IMPORTANT: If you encounter CORS errors, you might need to configure your n8n instance
    // to allow requests from your frontend's origin. For local file-based testing,
    // n8n might need to allow 'null' origin or all origins ('*') during development.

    function appendMessage(sender, message) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', sender);
        if (sender === 'bot') {
            messageElement.innerHTML = marked.parse(message); // Parse markdown for bot messages
        } else {
            messageElement.textContent = message;
        }
        chatBox.appendChild(messageElement);
        chatBox.scrollTop = chatBox.scrollHeight; // Scroll to bottom
    }

    async function sendMessage() {
        const message = userInput.value.trim();
        if (message === '') return;

        appendMessage('user', message);
        userInput.value = '';

        // Create and append thinking animation
        const thinkingAnimationElement = document.createElement('div');
        thinkingAnimationElement.classList.add('thinking-animation');
        thinkingAnimationElement.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';
        chatBox.appendChild(thinkingAnimationElement);
        chatBox.scrollTop = chatBox.scrollHeight; // Scroll to bottom to show animation

        try {
            const response = await fetch(N8N_API_ENDPOINT, {
                method: 'POST', // Assuming n8n webhook expects POST for input
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chatInput: message, // Changed 'message' to 'chatInput' to match n8n's expectation
                    sessionId: sessionId // Use the dynamic session ID
                }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            // n8n returns a JSON object with an 'output' field
            const botResponse = data.output || JSON.stringify(data, null, 2);
            chatBox.removeChild(thinkingAnimationElement); // Remove animation before appending actual response
            appendMessage('bot', botResponse);

        } catch (error) {
            chatBox.removeChild(thinkingAnimationElement); // Remove animation even on error
            appendMessage('bot', 'Error: Could not connect to n8n. Please check the console for details and ensure n8n is running with the correct webhook URL.');
            console.error('Error sending message to n8n:', error);
        }
    }

    sendBtn.addEventListener('click', sendMessage);

    userInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            sendMessage();
        }
    });

    // Initial bot message
    const initialBotMessage = 'Hello! How can I help you today?';
    appendMessage('bot', initialBotMessage);

    // Reset conversation functionality
    resetBtn.addEventListener('click', () => {
        chatBox.innerHTML = ''; // Clear all messages
        userInput.value = ''; // Clear user input
        sessionId = crypto.randomUUID(); // Generate a new session ID
        localStorage.setItem('chatSessionId', sessionId); // Store the new session ID
        appendMessage('bot', initialBotMessage); // Append initial bot message
    });
});
