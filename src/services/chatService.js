/*
  Chat provider boundary (future-ready adapter).
  Today: ChatWindow uses the existing local scripted router in `src/chatbot/`.
  Future: swap this module's implementation to call an external LLM/API endpoint
  without changing any UI components inside `src/components/ChatBot/`.
*/
import { matchIntent } from "../chatbot/router";
import buildResponse from "../chatbot/responses";

export async function getChatResponse(userMessage) {
  const intent = matchIntent(userMessage);
  return buildResponse(intent, userMessage);
}
