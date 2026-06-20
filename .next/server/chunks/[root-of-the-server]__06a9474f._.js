module.exports = {

"[project]/.next-internal/server/app/api/generate/route/actions.js [app-rsc] (server actions loader, ecmascript)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
}}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}}),
"[project]/src/app/api/generate/route.tsx [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname } = __turbopack_context__;
{
// For App Router: /app/api/generate/route.ts
__turbopack_context__.s({
    "GET": (()=>GET),
    "POST": (()=>POST)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
// Get the API base URL from environment variables, with a fallback
const API_BASE_URL = process.env.API_BASE_URL || 'https://6709azb62m.execute-api.us-east-1.amazonaws.com/prod';
async function POST(request) {
    try {
        const body = await request.json();
        const response = await fetch(`${API_BASE_URL}/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });
        const data = await response.json();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(data, {
            status: response.status
        });
    } catch (error) {
        console.error('Error proxying request:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Internal server error'
        }, {
            status: 500
        });
    }
}
async function GET(request) {
    try {
        // Extract the executionArn from the URL search params
        const { searchParams } = new URL(request.url);
        const executionArn = searchParams.get('executionArn');
        if (!executionArn) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: 'Missing executionArn parameter'
            }, {
                status: 400
            });
        }
        // Construct the URL properly - use encodeURIComponent to handle special characters
        const apiUrl = `${API_BASE_URL}/status?executionArn=${encodeURIComponent(executionArn)}`;
        console.log('Calling API URL:', apiUrl); // Log the URL for debugging
        const response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        });
        if (!response.ok) {
            console.error('API responded with status:', response.status);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                message: `API request failed with status ${response.status}`
            }, {
                status: response.status
            });
        }
        // Use the safer parsing method
        const data = await safeParseJson(response);
        console.log('Parsed API response:', data); // Log the parsed data for debugging
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(data, {
            status: response.status
        });
    } catch (error) {
        console.error('Error checking API:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Internal server error',
            error: error instanceof Error ? error.message : String(error)
        }, {
            status: 500
        });
    }
}
// Helper function to safely parse JSON with error handling
async function safeParseJson(response) {
    try {
        // Get the text response
        const text = await response.text();
        console.log('Raw API response:', text);
        try {
            // Try to parse as JSON directly
            return JSON.parse(text);
        } catch (parseError) {
            console.error('JSON parse error:', parseError);
            // Try to fix common JSON issues
            let fixedText = text;
            // Fix missing commas between fields (look for "}\n" or "}" followed by a quote)
            fixedText = fixedText.replace(/"\s*}\s*"/g, '"},{"');
            fixedText = fixedText.replace(/"\s*"([^:])/g, '","$1');
            // Fix missing commas after values before next property
            fixedText = fixedText.replace(/"([^"]*?)"\s*"([^"]*?)":/g, '"$1","$2":');
            // Try to parse the fixed text
            try {
                console.log('Attempting to parse fixed JSON:', fixedText);
                return JSON.parse(fixedText);
            } catch (fixedParseError) {
                console.error('Failed to parse fixed JSON:', fixedParseError);
                // If all else fails, return a structured response with the raw text
                return {
                    status: "Running",
                    message: "Could not parse API response",
                    rawResponse: text
                };
            }
        }
    } catch (error) {
        console.error('Error reading response:', error);
        return {
            status: "Failed",
            message: "Error reading API response",
            error: error instanceof Error ? error.message : String(error)
        };
    }
}
}}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__06a9474f._.js.map