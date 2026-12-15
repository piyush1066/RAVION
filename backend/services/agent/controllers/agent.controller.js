import axios from "axios";
import { graph } from "../graph/graph.js";

export const agent= async (req,res) => {
    try {
        const {prompt, conversationId , agent} = req.body
        
        await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {conversationId, role:"user", content:prompt})
        
        console.log("USER PROMPT:", prompt);

        const result = await graph.invoke({
            prompt, conversationId, agent
        }) 
        console.log("GRAPH RESULT:", result);

        const response = result.aiResponse

        await axios.post(`${process.env.CHAT_SERVICE}/save-message`, {
            conversationId,
            role: "assistant",
            content: response,
            images:result.images
        })
        return res.status(200).json({
            answer:result.aiResponse,
            images:result.images
        })

    } catch (error) {
        return res.status(500).json({message: `agent error ${error}`})
    }
}
