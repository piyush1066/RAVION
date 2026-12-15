import { searchTool } from "../config/tavily.js"

export const searchAgent = async (state) => {
    try {
        const prompt = state.prompt ?? "";
        const wantsRecentResults = /\b(latest|recent|today|current|currently|right now|this week|this month|breaking|as of)\b/i.test(prompt);
        const isFinanceQuery = /\b(stock|stocks|market|finance|financial|price|crypto|bitcoin|economy|earnings)\b/i.test(prompt);
        const isNewsQuery = /\b(news|headline|headlines|politics|election|sports|war|incident)\b/i.test(prompt);
        const timeRange = /\b(today|right now|currently|current|breaking)\b/i.test(prompt)
            ? "day"
            : /\b(this month|month)\b/i.test(prompt)
                ? "month"
                : wantsRecentResults ? "week" : undefined;
        const topic = isFinanceQuery ? "finance" : isNewsQuery ? "news" : "general";
        const results = await searchTool.invoke({
            query: prompt,
            topic,
            ...(timeRange ? { timeRange } : {})
        });

        const images = Array.isArray(results.images)
            ? results.images
                .map((image) => typeof image === "string" ? image : image?.url)
                .filter((url) => typeof url === "string" && url.length > 0)
            : [];

        return {
            ...state,
            searchResults: results,
            images
        }
    } catch (error) {
        console.error("Tavily search failed:", error);
        throw error;
    }
}
