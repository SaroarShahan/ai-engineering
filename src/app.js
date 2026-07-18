import { checkEnvironment } from "./utils"
import { openai } from "./utils/ai"

checkEnvironment();

const messages = [{
  role: "user",
  content: `Suggest some gifts for someone who loves hiphop music. 
    Make these suggestions thoughtful and practical. Your response 
    must be under 100 words. Skip intros and conclusions. 
    Only output gift suggestions.`
}]

const response = await openai.chat.completions.create({
  model: process.env.AI_MODEL,
  messages
})

messages.push({
  role: "assistant",
  content: response.choices[0].message.content
})

messages.push({
  role: "user",
  content: `Make the suggestions more budget-friendly.
  Every gift must cost less than $40.`
})

// Send the complete conversation history again
const finalResponse = await openai.chat.completions.create({
  model: process.env.AI_MODEL,
  messages
})

// Log only the final response
console.log(finalResponse.choices[0].message.content)

// console.log(response.choices[0].message.content)