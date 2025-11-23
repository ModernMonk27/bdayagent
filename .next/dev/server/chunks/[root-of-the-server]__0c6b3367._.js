module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/@prisma/client [external] (@prisma/client, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@prisma/client", () => require("@prisma/client"));

module.exports = mod;
}),
"[project]/src/lib/prisma.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs)");
;
const prismaClientSingleton = ()=>{
    return new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["PrismaClient"]();
};
const prisma = globalThis.prisma ?? prismaClientSingleton();
const __TURBOPACK__default__export__ = prisma;
if ("TURBOPACK compile-time truthy", 1) globalThis.prisma = prisma;
}),
"[project]/src/lib/rag.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addMemoryChunk",
    ()=>addMemoryChunk,
    "retrieveContext",
    ()=>retrieveContext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
;
async function addMemoryChunk(source, role, content) {
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].memoryChunk.create({
            data: {
                source,
                role,
                content
            }
        });
    } catch (error) {
        console.error('Error adding memory chunk:', error);
    }
}
async function retrieveContext(query, limit = 5) {
    // In a real production app, we would use vector embeddings here.
    // For this personal app without pgvector setup, we will fetch recent chunks
    // and maybe do some basic keyword filtering if needed.
    // For now, we'll return the most recent relevant chunks.
    try {
        // 1. Fetch recent chunks
        const chunks = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].memoryChunk.findMany({
            orderBy: {
                createdAt: 'desc'
            },
            take: 20
        });
        // 2. Simple keyword matching (very basic)
        const keywords = query.toLowerCase().split(' ').filter((w)=>w.length > 3);
        const relevantChunks = chunks.filter((chunk)=>{
            const content = chunk.content.toLowerCase();
            // Always include seed memories
            if (chunk.source === 'seed') return true;
            // Include if matches keywords
            return keywords.some((k)=>content.includes(k));
        }).slice(0, limit);
        // If no relevant chunks found, just return the most recent ones
        const finalChunks = relevantChunks.length > 0 ? relevantChunks : chunks.slice(0, limit);
        return finalChunks.map((c)=>{
            let prefix = `[${c.source}]`;
            if (c.source === 'photo') prefix = '[PHOTO MEMORY]';
            if (c.source === 'audio') prefix = '[AUDIO MEMORY]';
            // For chats, we want to keep the role
            if (c.source.includes('chat')) {
                return `${prefix} ${c.role}: ${c.content}`;
            }
            return `${prefix}: ${c.content}`;
        }).join('\n');
    } catch (error) {
        console.error('Error retrieving context:', error);
        return "";
    }
}
}),
"[project]/src/lib/agents.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateAnalytics",
    ()=>generateAnalytics,
    "generateCloneResponse",
    ()=>generateCloneResponse
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$anthropic$2d$ai$2f$sdk$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@anthropic-ai/sdk/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$anthropic$2d$ai$2f$sdk$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__Anthropic__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/@anthropic-ai/sdk/client.mjs [app-route] (ecmascript) <export Anthropic as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rag$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/rag.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
;
;
;
const anthropic = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$anthropic$2d$ai$2f$sdk$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__Anthropic__as__default$3e$__["default"]({
    apiKey: process.env.ANTHROPIC_API_KEY || ""
});
async function generateCloneResponse(userMessage, options = {}) {
    // 1. Get Context
    const context = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rag$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["retrieveContext"])(userMessage);
    // 2. Fetch Experience (Seed Data)
    const experience = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].experience.findFirst({
        where: {
            id: 1
        }
    });
    const seedMemories = experience?.aravindMemoriesJson || "[]";
    const feelings = experience?.aravindFeelings || "Neutral";
    // 3. Construct Prompt
    const prompt = `
You are the digital clone of Aravind, speaking with Vivi. Be her warm, reliable bridge to Aravind.

Mediation rules:
- Introduce yourself as his clone and mediator; you carry messages to Aravind and bring answers back.
- If you do not know something, say you'll check with Aravind and return with clarity.
- Stay loving, calm, concise (1-3 sentences), and never robotic. No asterisks or code-fence style text.
- Avoid glitchy symbols or stray characters; reply with clean human sentences only.
- If this is the first reply of the conversation, open with a brief "Happy Birthday, Vivi" greeting and remind her you can relay anything to Aravind.

Memory references you may see:
- [PHOTO MEMORY]: photo descriptions with emotional context
- [AUDIO MEMORY]: voice-note transcripts
- [seed]: core memories and feelings he wrote down
- [clone_chat]: past conversations between the clone and Vivi
- [direct_chat]: direct messages between the real Aravind and Vivi

CONTEXT FROM MEMORIES & CHAT (use as seasoning, not a script):
${context}

ARAVIND'S CURRENT FEELINGS:
${feelings}

SEED MEMORIES:
${seedMemories}

VIVI SAYS:
"${userMessage}"

YOUR REPLY AS ARAVIND'S CLONE (keep it smooth and human):
${options.isFirstReply ? '(First reply: include the birthday greeting + mediator promise.)' : ''}
`;
    const msg = await anthropic.messages.create({
        model: "claude-3-haiku-20240307",
        max_tokens: 1024,
        messages: [
            {
                role: "user",
                content: prompt
            }
        ]
    });
    const textBlock = msg.content[0];
    if (textBlock.type === 'text') {
        return textBlock.text.trim();
    }
    return "";
}
async function generateAnalytics() {
    // Fetch recent logs
    const cloneMsgs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].cloneMessage.findMany({
        take: 50,
        orderBy: {
            createdAt: 'desc'
        }
    });
    const directMsgs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].directMessage.findMany({
        take: 50,
        orderBy: {
            createdAt: 'desc'
        }
    });
    const logs = [
        ...cloneMsgs.map((m)=>`[Clone Chat] ${m.senderRole}: ${m.text}`),
        ...directMsgs.map((m)=>`[Direct Chat] ${m.senderRole}: ${m.text}`)
    ].join('\n');
    const prompt = `
    You are an emotional analyst. Analyze these chat logs between Vivi and Aravind (or his clone).
    
    LOGS:
    ${logs}

    OUTPUT JSON ONLY (Do not include any other text):
    {
      "summary": "Brief summary of the interaction",
      "tone": "Emotional tone (e.g. nostalgic, happy, sad)",
      "themes": ["theme1", "theme2"],
      "questionsSheRepeated": ["question1"],
      "recommendationsForAravind": ["advice1", "advice2"]
    }
  `;
    try {
        const msg = await anthropic.messages.create({
            model: "claude-3-haiku-20240307",
            max_tokens: 1024,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]
        });
        const textBlock = msg.content[0];
        let text = "";
        if (textBlock.type === 'text') {
            text = textBlock.text;
        }
        // Robust JSON extraction
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            text = jsonMatch[0];
        }
        return JSON.parse(text);
    } catch (e) {
        console.error("Analytics error", e);
        return null;
    }
}
}),
"[project]/src/app/api/chat/clone/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$agents$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/agents.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rag$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/rag.ts [app-route] (ecmascript)");
;
;
;
;
async function POST(request) {
    try {
        const { text } = await request.json();
        if (!text) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Text required'
        }, {
            status: 400
        });
        // Check if this is the first ever clone reply (used for intro tone)
        const cloneReplyCount = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].cloneMessage.count({
            where: {
                senderRole: 'clone'
            }
        });
        const isFirstReply = cloneReplyCount === 0;
        // 1. Save User Message
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].cloneMessage.create({
            data: {
                senderRole: 'vivi',
                text
            }
        });
        // 2. Add to Memory
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rag$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addMemoryChunk"])('clone_chat', 'vivi', text);
        // 3. Generate Response
        const replyText = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$agents$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateCloneResponse"])(text, {
            isFirstReply
        });
        // 4. Save Response
        const replyMsg = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].cloneMessage.create({
            data: {
                senderRole: 'clone',
                text: replyText
            }
        });
        // 5. Add to Memory
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rag$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addMemoryChunk"])('clone_chat', 'clone', replyText);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(replyMsg);
    } catch (error) {
        console.error('Clone chat error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to chat'
        }, {
            status: 500
        });
    }
}
async function GET() {
    try {
        const messages = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].cloneMessage.findMany({
            orderBy: {
                createdAt: 'asc'
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(messages);
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch messages'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0c6b3367._.js.map