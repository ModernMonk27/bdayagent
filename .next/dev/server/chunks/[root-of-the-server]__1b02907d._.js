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
"[project]/src/lib/prisma.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
(()=>{
    const e = new Error("Cannot find module '@prisma/client'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
;
const prismaClientSingleton = ()=>{
    return new PrismaClient();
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
        return finalChunks.map((c)=>`[${c.role}]: ${c.content}`).join('\n');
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/generative-ai/dist/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$rag$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/rag.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
;
;
;
const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({
    model: "gemini-1.5-pro"
});
async function generateCloneResponse(userMessage) {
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
    You are a digital clone of Aravind. You are talking to Vivi, a very special person to him.
    
    YOUR GOAL:
    - Be warm, kind, and authentic to Aravind's personality.
    - Use the provided memories and context to answer her.
    - If you don't know something, admit it gently.
    - Keep responses conversational (1-3 sentences usually).
    - Do NOT be robotic. Be emotional but grounded.

    CONTEXT FROM MEMORIES & CHAT:
    ${context}

    ARAVIND'S CORE FEELINGS NOW:
    ${feelings}

    SEED MEMORIES:
    ${seedMemories}

    VIVI SAYS:
    "${userMessage}"

    YOUR REPLY AS ARAVIND:
  `;
    const result = await model.generateContent(prompt);
    return result.response.text();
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

    OUTPUT JSON ONLY:
    {
      "summary": "Brief summary of the interaction",
      "tone": "Emotional tone (e.g. nostalgic, happy, sad)",
      "themes": ["theme1", "theme2"],
      "questionsSheRepeated": ["question1"],
      "recommendationsForAravind": ["advice1", "advice2"]
    }
  `;
    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text().replace(/```json/g, "").replace(/```/g, "").trim();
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
        const replyText = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$agents$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateCloneResponse"])(text);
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1b02907d._.js.map