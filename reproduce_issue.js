
const safeParseJson = (text) => {
    try {
        // Try to parse as JSON directly
        return JSON.parse(text);
    } catch (parseError) {
        console.log('JSON parse error (expected):', parseError.message);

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
            console.error('Failed to parse fixed JSON:', fixedParseError.message);
            return null;
        }
    }
};

// Test case 1: Concatenated JSON objects (simulating the issue)
const input1 = '{"status":"running"}{"status":"completed"}';
// Wait, the regex expects quotes around the braces? 
// The regex is: /"\s*}\s*"/g 
// It matches Quote, optional space, CloseBrace, optional space, Quote.
// So input1 won't match because there is no quote before brace?
// Ah, `running"` ends with quote.
// `{"status":"running"}{"status":"completed"}`
// "running" -> quote is before `}`.
// `}` -> close brace.
// `{"` -> quote is after `{`.
// Wait, the regex is `/"\s*}\s*"/g`. It matches `"` then `}` then `"`.
// in `...running"}{"status...`: `"` is present, then `}` is present, then `{` is present, then `"`.
// The regex DOES NOT match `{`. It matches `"` followed by `}` followed by `"`.
// It ignores the `{` in between? No.
// `\s*` includes whitespace but `{` is not whitespace.
// So `...running"}{"status...` does NOT match `/"\s*}\s*"/g` because of the `{`.

// Let's try to understand what the developer intended.
// Maybe `{"a":"b"}"c":"d"`?
// Or maybe they thought `\s*` matches anything? No.

// What if the input is `{"a":"b"}"{"c":"d"}`?
// That's weird.

// Let's test the input that presumably failed.
// If the API returns newline separated JSONs: `{"a":1}\n{"b":2}`.
// Regex won't match `{` either.

console.log("Testing Input 1:");
safeParseJson('{"status":"running"}{"status":"completed"}');

console.log("\nTesting Input 2:");
// Maybe missing comma in object?
safeParseJson('{"a":"b" "c":"d"}');
