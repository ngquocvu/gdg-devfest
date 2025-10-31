# 🚀 Quick Start Guide - Gemini Angular Codelab

This is a condensed version of the full codelab. Use this for a quick setup!

## Prerequisites Checklist

- [ ] Node.js v18+ installed
- [ ] Code editor (VS Code recommended)
- [ ] Google account for AI Studio
- [ ] Basic Angular & TypeScript knowledge

## 5-Minute Setup

### 1. Install Dependencies

```bash
cd gdg-angular
npm install
```

### 2. Get Your Gemini API Key

1. Visit: https://aistudio.google.com/app/apikey
2. Click "Create API Key"
3. Copy your key

### 3. Configure API Key

Edit `src/services/gemini.service.ts` line 22:

```typescript
apiKey: 'YOUR_API_KEY_HERE', // 👈 Paste your key here
```

### 4. Run the App

```bash
npm run dev
```

Visit: `http://localhost:4200`

## Quick Test Prompts

Try these in the chat:

```
1. What's the weather in Tokyo?
2. Status for order 501?
3. Who won the Nobel Prize in Physics in 2023?
```

## Next Steps

See the full [CODELAB.md](./CODELAB.md) for:

- Detailed architecture explanation
- Building custom function tools
- Advanced features (streaming, multimodal)
- Best practices & security
- Challenges & extensions

## Troubleshooting

**Can't connect?**

- Check API key has no spaces
- Verify internet connection
- Check browser console for errors

**Functions not working?**

- See full codelab Part 5 for implementation details

## Resources

- 📖 [Full Codelab](./CODELAB.md)
- 🌐 [Gemini API Docs](https://ai.google.dev/docs)
- 💬 [Google AI Studio](https://aistudio.google.com)

**Happy Coding! 🎉**
