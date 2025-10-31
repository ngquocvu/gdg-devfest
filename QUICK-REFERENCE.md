# 📄 Codelab Quick Reference Card

**Gemini API + Angular Chatbot Workshop**

---

## 🚀 5-Minute Setup

```bash
# 1. Install dependencies
npm install

# 2. Get API key: https://aistudio.google.com/app/apikey

# 3. Add key to: src/services/gemini.service.ts (line 22)

# 4. Run app
npm run dev
```

---

## 📚 Documentation Quick Links

| Need              | Document                                         | Time   |
| ----------------- | ------------------------------------------------ | ------ |
| Complete tutorial | [CODELAB.md](./CODELAB.md)                       | 60 min |
| Quick setup       | [CODELAB-QUICKSTART.md](./CODELAB-QUICKSTART.md) | 5 min  |
| Teaching guide    | [PRESENTER-GUIDE.md](./PRESENTER-GUIDE.md)       | -      |
| Progress tracking | [CHECKLIST.md](./CHECKLIST.md)                   | -      |
| Questions/Help    | [FAQ.md](./FAQ.md)                               | -      |
| Presentation      | [SLIDES-OUTLINE.md](./SLIDES-OUTLINE.md)         | -      |

---

## 🎯 Learning Path

```
1. Setup (15 min)
   └─> Install → Get API Key → Configure → Run

2. Learn Basics (20 min)
   └─> Architecture → Gemini Service → Function Calling

3. Build Custom Tool (15 min)
   └─> Add Function → Test → Debug

4. Advanced Topics (10 min)
   └─> Grounding → Best Practices → Next Steps
```

---

## 🔑 Key Concepts

**Gemini API**: Google's multimodal AI model API  
**Function Calling**: Let AI execute your custom functions  
**Grounding**: Connect AI to real-world data sources  
**Chat Session**: Maintains conversation context  
**Model**: gemini-2.5-flash (fast) or gemini-2.5-pro (powerful)

---

## 🧪 Test Prompts

Try these in your chatbot:

```
✅ "What's the weather in Tokyo?"
✅ "Status for order 501?"
✅ "Who won the Nobel Prize in 2023?"
✅ "What's the stock price for GOOGL?" (after Part 5)
```

---

## 🛠️ Project Structure

```
src/
├── app.component.ts           # Chat UI
├── services/
│   ├── gemini.service.ts      # API integration ⭐
│   └── available-tools.ts     # Function tools ⭐
├── models/
│   └── chat.model.ts          # Types
└── components/
    └── chat-message/          # Message display
```

⭐ = You'll edit these files

---

## 💻 Code Snippets

### Add a Custom Function

```typescript
// 1. Implementation (available-tools.ts)
function myFunction(param: string): object {
  return { result: "data" };
}

// 2. Add to implementations
export const toolImplementations = {
  getWeather,
  getOrderStatus,
  myFunction  // Add here!
};

// 3. Add declaration
{
  name: "myFunction",
  description: "Clear description here",
  parameters: {
    type: Type.OBJECT,
    properties: {
      param: { type: Type.STRING, description: "..." }
    }
  }
}

// 4. Update service (gemini.service.ts)
tools: [
  { functionDeclarations },  // Import and add!
  { googleSearch: {} }
]
```

---

## 🐛 Common Issues & Fixes

| Problem             | Solution                            |
| ------------------- | ----------------------------------- |
| API key invalid     | Check for spaces, regenerate key    |
| Function not called | Improve description, check name     |
| Port in use         | Use `--port 4201`                   |
| npm install fails   | Clear cache, delete node_modules    |
| Blank page          | Check console (F12), verify API key |

---

## 🔒 Security Checklist

- [ ] Never commit API keys to Git
- [ ] Use environment variables
- [ ] Add `.env.local` to `.gitignore`
- [ ] Use backend proxy for production
- [ ] Implement rate limiting
- [ ] Validate user input

---

## 📊 Success Criteria

**Basic (Required):**

- [x] App runs locally
- [x] Chat works with Gemini
- [x] Understand function calling
- [x] One custom tool created

**Advanced (Optional):**

- [ ] Best practices applied
- [ ] Multiple tools created
- [ ] Challenges completed
- [ ] Ready to build projects

---

## 🎓 What You'll Learn

✅ Gemini API integration  
✅ Function calling concept  
✅ Real-time chat interface  
✅ AI best practices  
✅ Production considerations

---

## 📱 Important URLs

**Get API Key:**  
https://aistudio.google.com/app/apikey

**Documentation:**  
https://ai.google.dev/docs

**Function Calling Guide:**  
https://ai.google.dev/docs/function_calling

**Angular Docs:**  
https://angular.dev

---

## 🆘 Need Help?

1. Check [FAQ.md](./FAQ.md)
2. Review relevant codelab section
3. Check browser console (F12)
4. Ask instructor/community
5. Search official docs

---

## 🎯 After Codelab

**Immediate:**

- [ ] Complete remaining challenges
- [ ] Build one custom use case
- [ ] Experiment with prompts

**This Week:**

- [ ] Build a full project
- [ ] Implement best practices
- [ ] Deploy to production

**This Month:**

- [ ] Explore advanced features
- [ ] Integrate into existing apps
- [ ] Share your learnings

---

## 💡 Project Ideas

- Customer support chatbot
- Educational tutor
- Code review assistant
- Data analysis helper
- Content writer
- Meeting summarizer
- Recipe finder
- Travel planner

**What will YOU build?**

---

## 📞 Support

**Documentation:** [MATERIALS-OVERVIEW.md](./MATERIALS-OVERVIEW.md)  
**Questions:** [FAQ.md](./FAQ.md)  
**Community:** [Your Discord/Slack]  
**Issues:** [GitHub Issues]

---

## 🎉 Congratulations!

You're now equipped to build AI-powered applications with Gemini and Angular!

**Next Steps:**

1. Complete the full codelab
2. Build something amazing
3. Share with the community
4. Help others learn

---

**Keep Learning! Keep Building! 🚀**

_Version 1.0 | October 2025 | GDG Community_

---

## 📋 Notes Space

Use this space for your own notes:

---

---

---

---

---
