# 🎤 Presenter's Guide - Gemini Angular Codelab

## 📋 Pre-Session Checklist

### 1 Week Before

- [ ] Test the complete codelab yourself
- [ ] Prepare demo environment
- [ ] Create backup API keys (Google AI Studio allows multiple)
- [ ] Set up screen sharing / projection
- [ ] Prepare example prompts list

### 1 Day Before

- [ ] Verify all dependencies work with latest versions
- [ ] Test internet connectivity at venue
- [ ] Prepare troubleshooting slides
- [ ] Create participant survey/feedback form

### Day Of

- [ ] Arrive 30 mins early
- [ ] Test projector/screen
- [ ] Have backup device ready
- [ ] Post links in chat: repo, API key page, docs

---

## ⏱️ Suggested Timeline (60 Minutes)

### Introduction (5 min)

- Welcome & introductions
- What they'll build
- Learning objectives
- Show final demo

### Part 1-2: Setup & Architecture (15 min)

- Guide through installation
- Explain Gemini API basics
- Walk through project structure
- Review key concepts: chat sessions, models

### Part 3-4: Core Implementation (20 min)

- Deep dive into GeminiService
- Explain function calling flow
- Live code the tool implementations
- Debug common issues together

### Part 5: Hands-On Activity (15 min)

- Participants add custom stock price tool
- Circulate to help individuals
- Share solutions on screen

### Part 6-7: Testing & Advanced Topics (10 min)

- Test the chatbot together
- Discuss grounding & search
- Show debugging techniques
- Preview advanced features

### Wrap-Up (5 min)

- Q&A
- Share additional resources
- Preview challenges
- Feedback form

---

## 🎯 Key Teaching Points

### For Each Section

#### Part 1: Setup

**Emphasize:**

- API key security (never commit!)
- Environment variables best practice
- Node version compatibility

**Common Issues:**

- npm install failures → clear cache, try yarn
- Port conflicts → use different port
- Missing dependencies → check Node version

#### Part 2: Architecture

**Emphasize:**

- Separation of concerns (service pattern)
- Angular signals for state management
- Standalone components benefits

**Demo:**

- Show the flow from UI → Service → API → Response
- Use browser dev tools to show network calls

#### Part 3: Gemini Service

**Emphasize:**

- Chat sessions maintain context
- Model selection impacts speed/quality
- Async/await pattern for API calls

**Live Code:**

- Show real API call in browser console
- Demonstrate error handling
- Explain response structure

#### Part 4: Function Calling

**Emphasize:**

- How Gemini decides to call functions
- Importance of clear descriptions
- The request → function → response loop

**Demo:**

- Console.log the function call arguments
- Show how to debug function calls
- Explain when to use functions vs. direct answers

#### Part 5: Custom Tool (Hands-On)

**Tips for Facilitating:**

- Walk through adding stock price function step-by-step
- Have solution ready to share
- Use "code along" style - type it live
- Pause frequently for questions

**Common Mistakes to Watch For:**

- Typos in function names
- Forgetting to add to toolImplementations
- Wrong parameter types in declaration
- Not importing functionDeclarations

#### Part 7: Grounding

**Emphasize:**

- Difference between function calling and search
- Citation importance for trust
- When to use grounding

**Demo:**

- Ask a current events question
- Show citation links in response
- Click through to source

---

## 💡 Pro Tips for Presenters

### Engagement Strategies

1. **Start with a Hook**

   - "Ask the AI anything!" - let audience suggest first prompt
   - Show a surprising/impressive example

2. **Interactive Moments**

   - Polls: "Who's used ChatGPT?" "Who's built with APIs?"
   - Live debugging: intentionally make a mistake
   - Ask for prompt ideas from audience

3. **Pacing**
   - Check understanding every 10 minutes
   - Use "thumbs up if following along"
   - Have fast/slow tracks ready

### Demo Best Practices

- **Use Large Font**: Terminal text should be readable from back
- **Zoom Browser**: 150-200% zoom for code
- **Dark Theme**: Easier on eyes, better contrast
- **Split Screen**: Code on left, browser on right
- **Live Typing**: Shows real development flow
- **Narrate Actions**: "Now I'm opening the service file..."

### Handling Questions

**If you don't know:**

- "Great question! Let me check the docs..."
- "I'm not sure, but we can test it together"
- "Let's park that and research after"

**Time Management:**

- "Good question - let's discuss in Q&A"
- "I'll share resources on that topic"
- "See me after for a detailed answer"

---

## 🐛 Common Issues & Solutions

### API Key Issues

**Symptom**: "Invalid API key" error

**Solutions:**

1. Check for extra spaces/quotes
2. Verify key is enabled in AI Studio
3. Check API quota limits
4. Try generating new key

**Prevention:**

- Demo getting a key live
- Show where to check quota
- Have backup keys ready

### Function Calling Not Working

**Symptom**: Functions never called or wrong args

**Debug Steps:**

1. Check console for "Calling tool:" log
2. Verify function name matches exactly
3. Review description clarity
4. Test with explicit prompt: "Use the getWeather function for Tokyo"

**Live Debug:**

- Add console.logs together
- Show response structure
- Demonstrate how Gemini decides

### Build/Runtime Errors

**Symptom**: App won't start or crashes

**Quick Fixes:**

```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install

# Try different port
npm run dev -- --port 4201

# Check Node version
node --version  # Should be 18+
```

### Slow API Responses

**Symptom**: Long wait times

**Solutions:**

- Switch to gemini-2.5-flash
- Check internet speed
- Verify no rate limiting
- Use shorter prompts

---

## 📊 Checkpoints for Understanding

Ask these questions to gauge comprehension:

**After Part 2:**

- "What's the role of GeminiService?"
- "What model are we using and why?"

**After Part 4:**

- "When does Gemini decide to call a function?"
- "What's in the functionDeclarations array?"

**After Part 5:**

- "Show me your stock price function"
- "What happens if you change the description?"

**After Part 7:**

- "What's the difference between function calling and grounding?"
- "Where do citation links come from?"

---

## 🎓 Extension Ideas for Advanced Groups

If your audience is moving fast:

### Quick Wins (5-10 min)

- Add another mock tool (calculator, translator)
- Change UI colors/styling
- Add conversation starter buttons

### Medium Challenges (15-20 min)

- Implement localStorage for chat history
- Add "clear chat" button
- Create loading states for different phases

### Advanced (30+ min)

- Streaming responses (typewriter effect)
- Image upload for multimodal
- Multiple conversation threads
- Deploy to Vercel/Netlify

---

## 📝 Feedback Collection

### During Session

- Monitor facial expressions, confusion
- Quick polls: "Rate your understanding 1-5"
- Encourage questions in chat

### End of Session

**Quick Survey (2-3 min):**

1. How clear was the content? (1-5)
2. Pacing: Too slow / Just right / Too fast
3. What was most helpful?
4. What was confusing?
5. What would you like to see next?

**Optional Deep Dive:**

- What will you build with this?
- Which part needs more explanation?
- Additional topics of interest?

---

## 🔗 Resources to Share

**During Codelab:**

- Repository: [Your repo URL]
- API Keys: https://aistudio.google.com/app/apikey
- Docs: https://ai.google.dev/docs

**Post-Codelab:**

- Full documentation links
- Community Discord/Slack
- Office hours schedule
- Next codelab dates

**Follow-Up Email Template:**

```
Subject: 🎉 Thanks for attending Gemini Angular Codelab!

Hi everyone,

Great job today! Here are the resources we covered:

📚 Resources:
- Codelab repo: [URL]
- Full documentation: [URL]
- Gemini API docs: https://ai.google.dev/docs
- Example projects: [URL]

🎯 Challenges to try:
1. Add 3 custom tools
2. Implement streaming responses
3. Deploy your chatbot

💬 Stay Connected:
- Join our Discord: [URL]
- Office hours: [Time/Link]
- Next codelab: [Date/Topic]

Questions? Reply to this email!

Happy building! 🚀
[Your Name]
```

---

## 🎬 Pre-Made Demo Scenarios

Have these ready to showcase:

### Scenario 1: Basic Chat

```
User: Hello!
Bot: [Greeting response]
User: What's the weather in San Francisco?
Bot: [Uses getWeather function]
```

### Scenario 2: Function Calling

```
User: I need to check order 505
Bot: [Uses getOrderStatus function]
User: What about order 450?
Bot: [Shows different status]
```

### Scenario 3: Search & Grounding

```
User: Who won the Super Bowl in 2024?
Bot: [Uses Google Search, shows citations]
User: Tell me more about the winning team
Bot: [Follow-up with grounded context]
```

### Scenario 4: Complex Multi-Turn

```
User: What's the weather in Tokyo?
Bot: [Weather response]
User: Should I bring an umbrella?
Bot: [Contextual answer based on previous weather]
```

---

## 🆘 Emergency Backup Plan

If everything fails:

**Plan A**: Pre-recorded Demo

- Have video of working app
- Walk through code instead of live demo

**Plan B**: Code Walkthrough

- Skip live coding
- Focus on architecture explanation
- Share working repo for later

**Plan C**: Pair Programming

- Team up participants
- Work through issues together
- Turn into collaborative debug session

**Plan D**: Offline Mode

- Explain concepts with slides
- Paper/whiteboard coding
- Schedule makeup session

---

## 🎯 Success Metrics

You nailed it if:

- ✅ 80%+ participants get app running
- ✅ Everyone understands function calling concept
- ✅ At least 50% complete custom tool exercise
- ✅ Good engagement (questions, excitement)
- ✅ Positive feedback scores (4+/5)

---

## 🌟 Final Tips

1. **Energy**: Stay enthusiastic! Your excitement is contagious
2. **Patience**: Some will be faster/slower - it's okay
3. **Empathy**: Remember your first time with APIs
4. **Flexibility**: Adapt to the room's pace
5. **Fun**: Make it enjoyable! Use humor, celebrate wins

**You've got this! Good luck! 🚀**

---

_Need help? Reach out to the GDG organizing team_
