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
"[project]/src/lib/viewBuilder.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildDualViews",
    ()=>buildDualViews
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/generative-ai/dist/index.mjs [app-route] (ecmascript)");
;
// Initialize Gemini API
const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](process.env.GEMINI_API_KEY || "");
async function buildDualViews(experience) {
    if (!process.env.GEMINI_API_KEY) {
        console.error("GEMINI_API_KEY is missing");
        // Return empty views if API key is missing to avoid crashing, or throw error?
        // For now, return empty JSONs or mock data.
        return {
            aravindViewJson: JSON.stringify({
                sections: []
            }),
            herViewJson: JSON.stringify({
                sections: []
            })
        };
    }
    const model = genAI.getGenerativeModel({
        model: "gemini-1.5-pro"
    });
    const prompt = `
    You are a gentle, empathetic intermediary helping two people reconnect on a birthday.
    Your job is to take their raw inputs and create TWO separate "view models" (JSON) that show each person how the other sees them, but filtered through a warm, safe, low-pressure lens.

    INPUTS:
    
    Role: Aravind (The Sender)
    - Memory 1: ${experience.aravindMem1 || "(empty)"}
    - Memory 2: ${experience.aravindMem2 || "(empty)"}
    - Feelings Now: ${experience.aravindFeelings || "(empty)"}
    - Comfort Style: ${experience.aravindComfort || "(empty)"}
    - Birthday Message Draft: ${experience.aravindMessage || "(empty)"}

    Role: Other (The Birthday Person)
    - Memory 1: ${experience.herMem1 || "(empty)"}
    - Memory 2: ${experience.herMem2 || "(empty)"}
    - Life Vibe Now: ${experience.herLifeVibe || "(empty)"}
    - Comfort Zone: ${experience.herComfort || "(empty)"}
    - Reply Note: ${experience.herReplyNote || "(empty)"}

    TASK:
    Generate a JSON object with exactly two keys: "aravind_view" and "her_view".
    
    1. "her_view" (What SHE sees):
       - A gentle header (title/subtitle) from someone who remembers her kindly.
       - A section blending Aravind's memories into a narrative.
       - A section polishing Aravind's birthday message (warm, gratitude, no pressure).
       - Optional activity suggestions based on comfort styles.

    2. "aravind_view" (What HE sees):
       - A header summarizing her emotional tone.
       - A section listing her memories.
       - A section summarizing her reply note emotionally and showing a polished version.
       - Optional activity suggestions (keep it low pressure).

    OUTPUT FORMAT (JSON ONLY):
    {
      "aravind_view": {
        "header": { "title": "...", "subtitle": "..." },
        "sections": [
          { "id": "1", "type": "card", "title": "...", "body": "..." },
          { "id": "2", "type": "memory_list", "items": [{ "text": "..." }] },
          { "id": "3", "type": "quote", "body": "..." },
          { "id": "4", "type": "activity_suggestion", "items": [{ "text": "..." }] }
        ]
      },
      "her_view": {
        "header": { "title": "...", "subtitle": "..." },
        "sections": [ ... ]
      }
    }

    IMPORTANT:
    - Output ONLY valid JSON. No markdown code blocks.
    - Use warm, safe, non-intrusive language.
  `;
    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text();
        // Clean up markdown code blocks if present
        text = text.replace(/```json/g, "").replace(/```/g, "").trim();
        const json = JSON.parse(text);
        return {
            aravindViewJson: JSON.stringify(json.aravind_view),
            herViewJson: JSON.stringify(json.her_view)
        };
    } catch (error) {
        console.error("Error generating views:", error);
        // Return empty views on error
        return {
            aravindViewJson: JSON.stringify({
                sections: []
            }),
            herViewJson: JSON.stringify({
                sections: []
            })
        };
    }
}
}),
"[project]/src/app/api/experience/update/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$viewBuilder$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/viewBuilder.ts [app-route] (ecmascript)");
;
;
;
async function POST(request) {
    try {
        const body = await request.json();
        const { role, data } = body;
        if (!role || ![
            'aravind',
            'other'
        ].includes(role)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Invalid role'
            }, {
                status: 400
            });
        }
        // Prepare update data based on role
        const updateData = {};
        if (role === 'aravind') {
            updateData.aravindMem1 = data.aravindMem1;
            updateData.aravindMem2 = data.aravindMem2;
            updateData.aravindFeelings = data.aravindFeelings;
            updateData.aravindComfort = JSON.stringify(data.aravindComfort || []);
            updateData.aravindMessage = data.aravindMessage;
        } else {
            updateData.herMem1 = data.herMem1;
            updateData.herMem2 = data.herMem2;
            updateData.herLifeVibe = data.herLifeVibe;
            updateData.herComfort = JSON.stringify(data.herComfort || []);
            updateData.herReplyNote = data.herReplyNote;
        }
        // Update experience
        let experience = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].experience.upsert({
            where: {
                id: 1
            },
            update: updateData,
            create: {
                id: 1,
                ...updateData
            }
        });
        // Generate views
        const views = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$viewBuilder$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildDualViews"])(experience);
        // Save generated views
        experience = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].experience.update({
            where: {
                id: 1
            },
            data: {
                aravindViewJson: views.aravindViewJson,
                herViewJson: views.herViewJson
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(experience);
    } catch (error) {
        console.error('Error updating experience:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to update experience'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ab672bdd._.js.map