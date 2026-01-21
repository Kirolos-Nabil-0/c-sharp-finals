export const quizQuestions = [
            {
                moduleId: 1,
                question: "What is the entry point of a C# console application?",
                options: ["Main() method", "Start() method", "Begin() method", "Execute() method"],
                correct: 0,
                explanation: "The Main() method is the entry point where program execution begins."
            },
            {
                moduleId: 2,
                question: "What does CLR stand for?",
                options: ["Common Language Runtime", "Core Language Reader", "Central Logic Register", "Common Logic Runtime"],
                correct: 0,
                explanation: "CLR (Common Language Runtime) is the runtime environment that executes managed .NET code."
            },
            {
                moduleId: 2,
                question: "What is the difference between CTS and CLS?",
                options: [
                    "CTS defines types, CLS defines language rules",
                    "They are the same thing",
                    "CTS is for C#, CLS is for VB.NET",
                    "CTS defines language rules, CLS defines types"
                ],
                correct: 0,
                explanation: "CTS (Common Type System) defines .NET types. CLS (Common Language Specification) defines language interoperability rules."
            },
            {
                moduleId: 2,
                question: "When does JIT compilation happen?",
                options: ["At runtime", "At compile time", "Before compilation", "Never"],
                correct: 0,
                explanation: "JIT (Just-In-Time) compilation happens at RUNTIME, converting IL to machine code for your specific CPU."
            },
            {
                moduleId: 3,
                question: "Which of the following is NOT a value type?",
                options: ["int", "bool", "array", "double"],
                correct: 2,
                explanation: "Arrays are reference types. int, bool, and double are value types."
            },
            {
                moduleId: 3,
                question: "What numeric type should you use for monetary values?",
                options: ["float", "double", "decimal", "int"],
                correct: 2,
                explanation: "decimal (128-bit) is the most precise type for monetary calculations."
            },
            {
                moduleId: 5,
                question: "What is the output of: 2 + 2 + \"WELCOME\"",
                options: ["4WELCOME", "WELCOME4", "WELCOME22", "22WELCOME"],
                correct: 0,
                explanation: "Math operations happen first (2 + 2 = 4), then concatenation with string: \"4WELCOME\""
            },
            {
                moduleId: 5,
                question: "What is the output of: \"WELCOME\" + 2 + 2",
                options: ["4WELCOME", "WELCOME4", "WELCOME22", "WELCOME 4"],
                correct: 2,
                explanation: "Once a string is encountered, all operations become concatenation: \"WELCOME22\""
            },
            {
                moduleId: 5,
                question: "If i = 2, what does Console.Write(++i) output?",
                options: ["2", "3", "4", "Error"],
                correct: 1,
                explanation: "++i is pre-increment: increment first (i becomes 3), then use the value (output 3)"
            },
            {
                moduleId: 7,
                question: "Which loop always executes at least once?",
                options: ["for", "while", "do-while", "foreach"],
                correct: 2,
                explanation: "do-while is a post-test loop that checks the condition after execution, so it runs at least once."
            },
            {
                moduleId: 7,
                question: "What is the difference between break and continue?",
                options: [
                    "break exits the loop, continue skips to next iteration",
                    "They do the same thing",
                    "continue exits the loop, break skips to next iteration",
                    "break pauses the loop, continue resumes it"
                ],
                correct: 0,
                explanation: "break exits the loop completely. continue skips the rest of the current iteration and goes to the next one."
            },
            {
                moduleId: 8,
                question: "What does \"Programming\".IndexOf('g') return?",
                options: ["3", "4", "7", "-1"],
                correct: 0,
                explanation: "IndexOf returns the first occurrence (0-based index). 'g' first appears at index 3."
            },
            {
                moduleId: 8,
                question: "What does \"  hello  \".Trim() return?",
                options: ["\"  hello  \"", "\"hello\"", "\" hello \"", "\"hello  \""],
                correct: 1,
                explanation: "Trim() removes leading and trailing whitespace, resulting in \"hello\""
            }
        ]
