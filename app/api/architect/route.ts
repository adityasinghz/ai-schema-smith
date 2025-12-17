import { HfInference } from '@huggingface/inference';
import { NextResponse } from 'next/server';

export const runtime = 'edge';

const hf = new HfInference(process.env.HF_API_KEY);

export async function POST(req: Request) {
    try {
        const { idea } = await req.json();

        if (!idea) {
            return NextResponse.json({ error: 'Idea is required' }, { status: 400 });
        }

        const systemPrompt = `
You are a Senior System Architect. 
Analyze the user's project idea and generate a database schema and infrastructure plan.

OUTPUT FORMAT:
Return a single JSON object (no markdown, no explanations) with this structure:
{
  "mermaidEr": "erDiagram\\n  User ||--o{ Post : writes",
  "mermaidArch": "graph TD\\n  lb[\\"Load Balancer\\"] --> api[\\"API Gateway\\"]",
  "sql": "CREATE TABLE ... (valid PostgreSQL code, include Foreign Keys)",
  "explanation": "Brief summary of the design choices"
}

IMPORTANT:
- The JSON must be valid. Escape quotes if necessary.
- Do NOT wrap the JSON in markdown code blocks.
- **CRITICAL FOR MERMAID**: 
  - **ALWAYS start with 'erDiagram' or 'graph TD' followed by a NEWLINE (\\n).**
  - Node IDs must NOT contain spaces (e.g., use 'ApiGateway', NOT 'Api Gateway'). 
  - Use brackets for labels with spaces: nodeID["Label Text"].
- For SQL, use standard PostgreSQL syntax.
    `;

        const response = await hf.chatCompletion({
            model: 'Qwen/Qwen2.5-Coder-32B-Instruct',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: idea }
            ],
            max_tokens: 3000,
            temperature: 0.1,
        });

        // Basic cleanup to ensure we get pure JSON
        let cleanJson = response.choices[0].message.content?.trim() || '';

        // Attempt to extract JSON if the model wraps it in markdown despite instructions
        const jsonMatch = cleanJson.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            cleanJson = jsonMatch[0];
        }

        // Further cleanup for common markdown artifacts if regex didn't catch specific blocks
        cleanJson = cleanJson.replace(/```json/g, '').replace(/```/g, '');

        try {
            const parsedData = JSON.parse(cleanJson);

            // SANITIZATION: Ensure newline after graph declaration
            if (parsedData.mermaidArch) {
                parsedData.mermaidArch = parsedData.mermaidArch
                    .replace(/^graph TD\s*/, 'graph TD\n') // Force newline after graph TD
                    .replace(/\\n/g, '\n'); // Ensure literal \n chars are converted if model escaped them
            }
            if (parsedData.mermaidEr) {
                parsedData.mermaidEr = parsedData.mermaidEr
                    .replace(/^erDiagram\s*/, 'erDiagram\n')
                    .replace(/\\n/g, '\n');
            }

            return NextResponse.json(parsedData);
        } catch (parseError) {
            console.error('JSON Parse Error:', parseError);
            console.log('Raw Output:', cleanJson);
            return NextResponse.json({
                error: 'Failed to parse AI response',
                raw: cleanJson
            }, { status: 500 });
        }

    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
