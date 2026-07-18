import { checkEnvironment } from "./utils"
import { openai } from "./utils/ai"

checkEnvironment();

const userPrompt = "Suggest some gifts for someone who loves hiphop music"

const userMessage = {
  role: "user",
  content: userPrompt
}

const response = await openai.chat.completions.create({
  model: process.env.AI_MODEL,
  messages: [ userMessage ]
})

console.log(response)