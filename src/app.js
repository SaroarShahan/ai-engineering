import { openai } from "./utils/ai"
import { autoResizeTextarea, checkEnvironment, setLoading } from "./utils";

checkEnvironment();

// Get UI elements
const giftForm = document.getElementById("gift-form");
const userInput = document.getElementById("user-input");
const outputContent = document.getElementById("output-content");

function start() {
  // Setup UI event listeners
  userInput.addEventListener("input", () => autoResizeTextarea(userInput));
  giftForm.addEventListener("submit", handleGiftRequest);
}

// Initialize messages array with system prompt
const messages = [
  {
    role: "system",
    content: `You are the Gift Genie!
    Make your gift suggestions thoughtful and practical.
    Your response must be under 100 words. 
    Skip intros and conclusions. 
    Only output gift suggestions.`,
  },
];

async function handleGiftRequest(e) {
  // Prevent default form submission
  e.preventDefault();

  // Get user input, trim whitespace, exit if empty
  const userPrompt = userInput.value.trim();
  if (!userPrompt) return;

  // Set loading state
  setLoading(true);

    // Add user message to messages array
    messages.push({ role: "user", content: userPrompt });
    const response = await openai.chat.completions.create({
      model: process.env.AI_MODEL,
      messages: messages,
    });

    // Get AI's response and add to messages array
    const aiResponse = response.choices[0].message.content;
    messages.push({ role: "assistant", content: aiResponse });

    // Display AI's response in the output container
    outputContent.textContent = aiResponse;

  // Clear loading state
  setLoading(false);
}

start();