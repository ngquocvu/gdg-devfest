# 📊 Slide Deck Outline - Gemini Angular Codelab

Use this outline to create presentation slides for your codelab session.

---

## Slide 1: Title Slide

**Title:** Integrate Gemini API into Angular Applications  
**Subtitle:** Build an AI-Powered Chatbot with Function Calling  
**Footer:** [Your Name] | GDG [Location] | [Date]

**Visual:** Screenshot of the final chatbot app

---

## Slide 2: What We'll Build Today

**Bullet Points:**

- ✨ Real-time AI chatbot
- 🛠️ Custom function tools
- 🌐 Web-grounded responses
- 💬 Modern chat interface

**Visual:** 4-panel screenshot showing different features

---

## Slide 3: Prerequisites

**You Should Have:**

- ✅ Node.js v18+ installed
- ✅ Basic Angular knowledge
- ✅ TypeScript familiarity
- ✅ Code editor (VS Code recommended)
- ✅ Google account

**Action:** "Check now - run `node --version` in terminal"

---

## Slide 4: What is Gemini?

**Key Points:**

- Google's multimodal AI model family
- State-of-the-art capabilities
- Multiple models for different needs:
  - Gemini 2.5 Flash (fast)
  - Gemini 2.5 Pro (powerful)
  - Gemini 2.0 Exp (experimental)

**Visual:** Gemini logo and model comparison table

---

## Slide 5: What is Function Calling?

**Definition:**
"Extend AI capabilities by letting it call your custom functions"

**Example Flow:**

```
User: "What's the weather in Tokyo?"
  ↓
Gemini: "I need weather data"
  ↓
Your Function: getWeather("Tokyo")
  ↓
Returns: { temp: "15°C", condition: "Cloudy" }
  ↓
Gemini: "It's 15°C and cloudy in Tokyo"
```

**Visual:** Flow diagram

---

## Slide 6: Why Function Calling?

**Use Cases:**

- 📦 Check order status
- 🌤️ Get real-time weather
- 💰 Fetch stock prices
- 🗓️ Book appointments
- 📊 Query databases
- 🔧 Control IoT devices

**Key Benefit:** "Make AI interact with YOUR data and systems"

---

## Slide 7: Project Architecture

**Visual:** Architecture diagram

```
┌─────────────────┐
│   User Types    │
└────────┬────────┘
         │
┌────────▼────────┐
│  Angular UI     │ ← app.component.ts
└────────┬────────┘
         │
┌────────▼────────┐
│ GeminiService   │ ← gemini.service.ts
└────────┬────────┘
         │
    ┌────▼────┐
    │ Gemini  │
    │   API   │
    └────┬────┘
         │
┌────────▼────────┐
│ Function Tools  │ ← available-tools.ts
└─────────────────┘
```

---

## Slide 8: Tech Stack

**Frontend:**

- Angular 20
- TypeScript 5.8
- TailwindCSS
- RxJS Signals

**AI/Backend:**

- @google/genai library
- Gemini 2.5 Flash model
- Function calling
- Grounded search

---

## Slide 9: Setup Steps (Overview)

**4 Simple Steps:**

1. 📦 Install: `npm install`
2. 🔑 Get API key from AI Studio
3. ⚙️ Configure in `gemini.service.ts`
4. 🚀 Run: `npm run dev`

**Action:** "Let's do this together now!"

---

## Slide 10: Getting Your API Key

**Step-by-Step:**

1. Visit: aistudio.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key
5. Keep it secure! ⚠️

**Visual:** Screenshots of AI Studio

**Security Note:** "Never commit API keys to Git!"

---

## Slide 11: Key Files Overview

| File                 | Purpose              |
| -------------------- | -------------------- |
| `gemini.service.ts`  | Core AI logic        |
| `available-tools.ts` | Function definitions |
| `app.component.ts`   | Chat UI              |
| `chat.model.ts`      | Type definitions     |

**Action:** "Let's explore each file"

---

## Slide 12: GeminiService Deep Dive

**Key Methods:**

```typescript
constructor(); // Initialize AI client
startChat(); // Create chat session
sendMessage(); // Send user input
handleResponse(); // Process AI response
```

**Visual:** Code snippet highlighting each method

---

## Slide 13: Chat Session Lifecycle

**Flow:**

1. User sends message
2. Service checks if chat exists
3. If not, creates new chat session
4. Sends message to Gemini
5. Processes response
6. Returns formatted message

**Visual:** Sequence diagram

---

## Slide 14: Function Calling Flow

**The Loop:**

```
1. User message → Gemini
2. Gemini analyzes intent
3. Does it need a function?
   YES: Request function call
   NO: Return text response
4. Execute function
5. Send result back to Gemini
6. Gemini formulates final answer
7. Display to user
```

**Visual:** Circular flow diagram

---

## Slide 15: Defining a Function Tool

**Three Parts:**

1. **Implementation** (the actual code)

   ```typescript
   function getWeather(location: string) {
     // Your logic here
   }
   ```

2. **Declaration** (tell Gemini about it)

   ```typescript
   {
     name: "getWeather",
     description: "Get weather for a location",
     parameters: { ... }
   }
   ```

3. **Mapping** (connect name to code)
   ```typescript
   toolImplementations = { getWeather };
   ```

---

## Slide 16: Hands-On Activity

**Your Task:** Add a stock price function

**Success Criteria:**

- ✅ Function returns mock stock data
- ✅ Gemini calls it when asked
- ✅ Response displays correctly

**Time:** 15 minutes

**Help Available:** Raise hand if stuck!

---

## Slide 17: Testing Your Chatbot

**Try These Prompts:**

```
1. "What's the weather in Tokyo?"
   → Tests getWeather function

2. "Status for order 501?"
   → Tests getOrderStatus function

3. "What's the GOOGL stock price?"
   → Tests YOUR custom function!

4. "Who won the Nobel Prize in 2023?"
   → Tests grounded search
```

---

## Slide 18: Debugging Tips

**Use Browser Console:**

- F12 to open DevTools
- Look for "Calling tool:" messages
- Check for errors
- Inspect API responses

**Common Issues:**

- ❌ API key invalid → Check for typos
- ❌ Function not called → Review description
- ❌ Wrong arguments → Check parameter types

---

## Slide 19: Grounding with Google Search

**What is Grounding?**

- Connects AI to real-world data
- Adds citations to responses
- Increases trust and accuracy

**How It Works:**

1. Enable in config: `{ googleSearch: {} }`
2. Gemini searches when needed
3. Returns response + sources
4. UI displays citation links [1] [2]

**Visual:** Screenshot showing citations

---

## Slide 20: Best Practices - Security

**DO ✅**

- Use environment variables
- Add `.env.local` to `.gitignore`
- Rotate keys periodically
- Monitor usage quotas

**DON'T ❌**

- Hardcode keys in code
- Commit keys to Git
- Share keys publicly
- Use same key everywhere

---

## Slide 21: Best Practices - Performance

**Model Selection:**

- 🏃 **Flash** - Fast, efficient, chat apps
- 💪 **Pro** - Complex tasks, analysis
- 🧪 **Exp** - Latest experimental features

**Optimization Tips:**

- Keep prompts concise
- Use appropriate model
- Implement caching
- Handle errors gracefully

---

## Slide 22: Best Practices - User Experience

**Good UX:**

- ✅ Show loading states
- ✅ Handle errors gracefully
- ✅ Provide example prompts
- ✅ Clear conversation starter
- ✅ Citation links

**Visual:** Before/after screenshots

---

## Slide 23: Advanced Features Preview

**What's Possible:**

1. **Streaming Responses**

   - Typewriter effect
   - Real-time updates

2. **Multimodal Input**

   - Upload images
   - Analyze with AI

3. **System Instructions**

   - Custom personality
   - Domain expertise

4. **Conversation Memory**
   - Persistent history
   - Multiple threads

---

## Slide 24: Challenge Ideas

**Take It Further:**

🎯 **Easy:**

- Add more mock tools
- Customize UI styling
- Add conversation starters

🎯 **Medium:**

- Implement localStorage
- Add clear chat button
- Show typing indicators

🎯 **Hard:**

- Streaming responses
- Image upload
- Deploy to production

---

## Slide 25: Real-World Applications

**What Can You Build?**

- 🏢 Customer support bot
- 📚 Educational tutor
- 🛍️ E-commerce assistant
- 📊 Data analysis helper
- 📝 Content writer
- 🔧 Code reviewer
- 🏥 Healthcare chatbot
- 🎮 Gaming companion

**Question:** "What will YOU build?"

---

## Slide 26: Resources

**Learn More:**

- 📖 [Gemini API Docs](https://ai.google.dev/docs)
- 💻 [GitHub Repo](your-repo-url)
- 🎓 [AI Studio](https://aistudio.google.com)
- 📚 [Angular Docs](https://angular.dev)

**Community:**

- Discord: [your-invite]
- Office Hours: [schedule]
- Next Event: [date]

---

## Slide 27: What We Learned

**Today You:**

- ✅ Integrated Gemini API
- ✅ Built a chatbot interface
- ✅ Implemented function calling
- ✅ Created custom tools
- ✅ Used grounded search
- ✅ Applied best practices

**You're now ready to build AI-powered apps!** 🚀

---

## Slide 28: Next Steps

**Continue Learning:**

1. Complete remaining challenges
2. Build your own project
3. Explore advanced features
4. Join the community
5. Share what you build!

**Resources in repo:** README, docs, examples

---

## Slide 29: Q&A

**Questions?**

💬 Ask now or reach out later:

- Email: [your-email]
- Discord: [your-handle]
- Twitter: [your-handle]

**Share Your Feedback:**
[Survey link]

---

## Slide 30: Thank You!

**You did great!** 🎉

**Stay Connected:**

- ⭐ Star the repo
- 🐦 Tweet your project
- 📧 Subscribe for updates
- 🤝 Join the community

**Keep building with AI!**

---

## 💡 Presentation Tips

### Design Recommendations

**Color Scheme:**

- Primary: Google Blue (#4285F4)
- Secondary: Gemini Purple (#8E44AD)
- Accent: Success Green (#00C851)
- Background: White or Light Gray

**Fonts:**

- Headers: Google Sans / Montserrat Bold
- Body: Roboto / Open Sans
- Code: Fira Code / JetBrains Mono

**Visuals:**

- Use screenshots from actual app
- Create flow diagrams for processes
- Include code snippets (syntax highlighted)
- Add icons for visual interest
- Keep text minimal, images prominent

### Animation Suggestions

**Effective Animations:**

- Fade in bullet points one at a time
- Slide in code examples
- Zoom into important details
- Use transitions for flow diagrams

**Avoid:**

- Excessive animations
- Distracting movements
- Long transitions

### Timing Guide

- Title/intro slides: 30 seconds each
- Concept slides: 2-3 minutes
- Demo/code slides: 4-5 minutes
- Activity slide: 15 minutes
- Summary slides: 1-2 minutes

**Total Presentation Time:** ~30 minutes (plus 30 min hands-on)

---

## 📝 Speaker Notes Template

**For Each Slide, Include:**

1. **Key Message:** One sentence summary
2. **Talk Track:** What to say (2-3 sentences)
3. **Demo/Action:** What to show/do
4. **Engagement:** Question to ask audience
5. **Transition:** How to move to next slide

**Example:**

**Slide: Function Calling Flow**

- **Key Message:** Function calling lets AI execute your code
- **Talk Track:** "When a user asks about weather, Gemini doesn't have real-time data. Instead, it calls your function, gets the result, and formulates a natural response."
- **Demo:** Show console.log of function being called
- **Engagement:** "What other functions might be useful?"
- **Transition:** "Let's see how to define these functions..."

---

## 🎨 Visual Assets Needed

**Screenshots to Take:**

1. Final chatbot interface (clean state)
2. Example conversation with function call
3. Console showing debug messages
4. AI Studio API key page
5. Code editor with key files
6. Grounded search with citations
7. Error handling example
8. Mobile responsive view (optional)

**Diagrams to Create:**

1. Architecture overview
2. Function calling flow
3. Data flow from user to response
4. Project file structure tree

**Icons to Use:**

- Chat bubble (💬)
- Robot/AI (🤖)
- Tools (🛠️)
- Search (🔍)
- Code (💻)
- Security (🔒)
- Speed (⚡)
- Success (✅)

---

**Good luck with your presentation! 🚀**
