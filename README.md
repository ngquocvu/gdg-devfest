<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Gemini AI Chatbot with Angular

A modern chatbot application powered by Google's Gemini API, built with Angular 20. Features function calling, grounded search, and a beautiful chat interface.

## 🎓 Codelab Materials

This repository includes comprehensive codelab materials for learning:

### For Participants

- **[📖 CODELAB.md](./CODELAB.md)** - Complete step-by-step tutorial (60 min)
- **[⚡ CODELAB-QUICKSTART.md](./CODELAB-QUICKSTART.md)** - Quick 5-minute setup guide
- **[✅ CHECKLIST.md](./CHECKLIST.md)** - Progress tracker for self-paced learning
- **[❓ FAQ.md](./FAQ.md)** - Frequently asked questions & troubleshooting

### For Instructors

- **[🎤 PRESENTER-GUIDE.md](./PRESENTER-GUIDE.md)** - Complete facilitation guide
- **[📊 SLIDES-OUTLINE.md](./SLIDES-OUTLINE.md)** - Presentation slide deck outline
- **[📚 MATERIALS-OVERVIEW.md](./MATERIALS-OVERVIEW.md)** - Documentation overview

> 💡 **New to this?** Start with [MATERIALS-OVERVIEW.md](./MATERIALS-OVERVIEW.md) for a guided tour of all resources!

## 🚀 Quick Start

**Prerequisites:** Node.js v18+

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Get your Gemini API Key:**

   - Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Create an API key

3. **Configure the key:**

   - Edit `src/services/gemini.service.ts`
   - Replace `YOUR_API_KEY_HERE` with your actual key

4. **Run the app:**

   ```bash
   npm run dev
   ```

5. **Open in browser:**
   - Visit `http://localhost:4200`

## ✨ Features

- 💬 Real-time chat with Gemini AI
- 🛠️ Function calling for custom tools (weather, orders)
- 🌐 Grounded search with web citations
- 🎨 Modern UI with TailwindCSS
- ⚡ Built with Angular 20 standalone components
- 🔄 Reactive state management with Signals

## 🏗️ Project Structure

```
src/
├── app.component.ts              # Main chat interface
├── services/
│   ├── gemini.service.ts         # Gemini API integration
│   └── available-tools.ts        # Custom function tools
├── models/
│   └── chat.model.ts             # TypeScript interfaces
└── components/
    └── chat-message/             # Message display component
```

## 🧪 Try These Prompts

```
1. What's the weather in Tokyo?
2. Status for order 501?
3. Who won the Nobel Prize in Physics in 2023?
```

## 📚 Learn More

- [Gemini API Documentation](https://ai.google.dev/docs)
- [Function Calling Guide](https://ai.google.dev/docs/function_calling)
- [Angular Documentation](https://angular.dev)

## 🎯 For Codelab Participants

Start with [CODELAB-QUICKSTART.md](./CODELAB-QUICKSTART.md) for quick setup, then follow [CODELAB.md](./CODELAB.md) for the complete learning experience!

## 🎤 For Instructors

Check [PRESENTER-GUIDE.md](./PRESENTER-GUIDE.md) for facilitation tips, timing, and troubleshooting advice.

---

**Built with ❤️ for the GDG community**
