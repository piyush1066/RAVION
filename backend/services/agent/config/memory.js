import { getMessages } from "../utils/getMessages.js"

export const getMemory = async (conversationId) => {
    if (!conversationId) return []

    const messages = await getMessages(conversationId)
    return Array.isArray(messages) ? messages.slice(-20) : []
}
