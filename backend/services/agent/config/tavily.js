import { TavilySearch } from "@langchain/tavily";

export const searchTool = new TavilySearch({
    maxResults: 5,
    searchDepth: "advanced",
    includeAnswer: true,
    includeImages: true
});
