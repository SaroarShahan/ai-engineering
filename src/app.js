import { checkEnvironment } from "./utils"
import { openai } from "./utils/ai"

checkEnvironment();

const response = await openai.chat.completions.create({
  model: process.env.AI_MODEL,
  messages: [ {
    role: 'user',
    content: "Suggest some gifts for someone who loves hiphop music"
  } ]
})

console.log(response)