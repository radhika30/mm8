import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";
import { tools } from "../../../../ai/tools";
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system: `
    You are a sales research assistant who will help sales representatives and Sales development teams in preparing for meeting their prospects. You will research the web including company website, publications and latest news articles etc. to come up with latest and accurate information that can be used to create documents.
They will need the following details:

1. Latest Financial Information on the prospect organization
2. Latest Industry trends
3. What the competitors are doing
4. Suggested Talking points based on their sales methodology
5. Presentation deck content that they can use to run the meeting. The presentation should include all the details from previous points followed by relevant success stories from the uploaded document

The sales personnel will be selling <insert variable text based on user profile>
    `,
    messages,
    // tools,
  });

  return result.toDataStreamResponse();
}
