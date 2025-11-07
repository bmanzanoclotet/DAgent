# How to get the agent working

Follow these steps to set up and run the agent:

1.  **Install Node.js**: Ensure you have Node.js installed on your computer. You can download it from the official Node.js website.

2.  **Clone n8n official GitHub repository**:
    ```bash
    git clone https://github.com/n8n-io/n8n.git
    ```

3.  **Run n8n local instance**:
    Navigate into the cloned `n8n` directory and run the following command to start a local n8n instance:
    ```bash
    cd n8n
    npx n8n
    ```
    Once it opens in your web browser, log in.

4.  **Import DAgent.json into n8n**:
    Inside your local n8n instance, import the `DAgent.json` workflow. After importing, copy the webhook link (inside the first node) provided by n8n. We will use this to send messages to the agent in the n8n backend.

5.  **Configure Gemini Node**:
    Configure the Gemini node within the imported workflow with an API key obtained from AI Studio. Detailed instructions for this configuration can be found in the workflow node annotations.

6.  **Update `script.js` with the webhook link**:
    Open the `DAgent/script.js` file and locate line 14. Paste the copied webhook link into the `N8N_API_ENDPOINT` variable on this line.

7.  **Update `index.html` with the n8n instance link**:
    Open the `DAgent/index.html` file and locate line 17. Assign the browser link of your local n8n instance to the `href` attribute on this line.

8.  **Open `index.html`**:
    Finally, open the `DAgent/index.html` file in your web browser to use the agent.
