# Design Devi - Your Divine Design Guide

A mystical AI chatbot powered by Groq API that provides divine wisdom on design topics. Design Devi embodies the confidence and wisdom of a goddess (Devi), answering questions related to UI/UX, branding, color theory, typography, and design tools.

## Features

- **Design-Focused Conversations**: Only responds to design-related questions
- **Mystical Devi Persona**: Confident, wise, and slightly mystical tone
- **Groq API Integration**: Fast, powerful AI responses using Llama 3.3 70B
- **Beautiful UI**: Purple gradient theme with smooth animations
- **Smart Filtering**: Server-side guardrails to ensure design-topic adherence
- **Custom Avatar**: Beautiful SVG avatar representing Design Devi

## Design Topics Covered

- UI/UX Design
- User Research & Personas
- Branding & Identity
- Color Theory & Palettes
- Typography & Fonts
- Layout & Grid Systems
- Accessibility (a11y)
- Design Systems & Components
- Design Tools (Figma, Sketch, Adobe XD, etc.)
- Visual Hierarchy
- Interaction Design
- Microinteractions

## Project Structure

```
design-devi/
├── server/
│   ├── index.js        # Express server with Groq API integration
│   ├── package.json    # Server dependencies
│   └── .env           # Environment variables (Groq API key)
└── public/
    ├── index.html     # Main HTML file
    ├── styles.css     # Styling with mystical theme
    ├── script.js      # Frontend JavaScript logic
    └── images/
        └── devi-avatar.svg  # Design Devi avatar
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Steps

1. Clone or navigate to the project directory:
```bash
cd design-devi
```

2. Install server dependencies:
```bash
cd server
npm install
```

3. Verify the `.env` file contains your Groq API key:
```bash
cat .env
# Should show: GROQ_API_KEY=your_api_key_here
```

## Running the Application

1. Start the server from the `server` directory:
```bash
cd server
npm start
```

2. Open your browser and navigate to:
```
http://localhost:8080
```

3. Start chatting with Design Devi about design topics!

## Usage Examples

### Design Questions (Will be answered)
- "What are the best practices for mobile UI design?"
- "Explain the 60-30-10 rule in color theory"
- "How do I create an accessible color palette?"
- "What's the difference between UX and UI?"
- "Tell me about typography hierarchy"

### Non-Design Questions (Will be politely refused)
- "What's the weather like?"
- "How do I cook pasta?"
- "Tell me about Python programming"

Design Devi will respond with:
> "Child of craft and color, your question wanders beyond my temple of design. Ask me of UI/UX, branding, color alchemy, or the sacred runes of typography, and I shall answer."

## Customization

### Change Avatar
Replace `public/images/devi-avatar.svg` with your own image (PNG, JPG, or SVG).

### Modify Design Keywords
Edit the `DESIGN_KEYWORDS` array in `server/index.js` to add or remove design topics:

```javascript
const DESIGN_KEYWORDS = [
  "ui", "ux", "branding", "color", "typography",
  // Add your keywords here
];
```

### Adjust AI Model Parameters
In `server/index.js`, modify the Groq API request:

```javascript
{
  model: "llama-3.3-70b-versatile",  // Change model
  temperature: 0.6,                   // Adjust creativity (0-1)
  max_tokens: 600                     // Change response length
}
```

### Customize System Prompt
Edit the system prompt in `server/index.js` to change Design Devi's personality:

```javascript
{
  role: "system",
  content: "You are Design Devi — customize this message..."
}
```

## API Configuration

The application uses the Groq API with the following configuration:

- **Model**: llama-3.3-70b-versatile
- **Temperature**: 0.6 (balanced creativity)
- **Max Tokens**: 600 (moderate response length)
- **Endpoint**: https://api.groq.com/openai/v1/chat/completions

## Security Notes

**IMPORTANT**: Your Groq API key is stored in the `.env` file.

- Never commit `.env` to version control
- Never share your API key publicly
- Consider rotating the API key if exposed
- Use environment variables in production

## Troubleshooting

### Server won't start
- Check that dependencies are installed: `npm install`
- Verify Node.js is installed: `node --version`
- Check if port 8787 is available

### API errors
- Verify your Groq API key is valid
- Check your internet connection
- Ensure you haven't exceeded API rate limits

### Frontend not loading
- Make sure the server is running
- Check browser console for errors (F12)
- Try a different browser
- Clear browser cache

### CORS errors
- Ensure the server's CORS middleware is properly configured
- Check that you're accessing from `localhost:8787`

## Tech Stack

- **Backend**: Node.js, Express
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **AI**: Groq API (Llama 3.3 70B)
- **Styling**: Custom CSS with gradient themes
- **Icons**: Inline SVG

## Future Enhancements

- Add conversation history persistence
- Implement markdown rendering for formatted responses
- Add dark/light theme toggle
- Create design resource recommendations
- Add image generation for design concepts
- Multi-language support
- Voice input/output

## License

See LICENSE file for details.

## Contributing

Feel free to submit issues and enhancement requests!

---

**Made with divine inspiration and code** ✨
# design-devi
# design-devi
# design-devi
