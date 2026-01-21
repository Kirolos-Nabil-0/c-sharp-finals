export const learningModules = [
            {
                id: 1,
                title: "C# Program Basics",
                icon: "📝",
                visualType: "code-structure",
                content: {
                    overview: "Every C# program needs a starting point - the Main() method. Think of it as the front door to your application.",
                    codeExample: `using System;

class Program
{
    static void Main(string[] args)
    {
        Console.WriteLine("Hello, C#!");
    }
}`,
                    keyPoints: [
                        { term: "using keyword", definition: "Imports a namespace (like import in JS, but for namespaces/types, not files)", examFrequency: "High" },
                        { term: "Main() method", definition: "The entry point where program execution begins - your app's front door", examFrequency: "Very High" },
                        { term: "Statements", definition: "Most lines end with semicolon (;), blocks use { ... }", examFrequency: "Medium" }
                    ],
                    examTips: [
                        "MCQs ask about Main() being the entry point",
                        "Questions about using keyword and semicolon usage are common",
                        "Without using System, you'd write: System.Console.WriteLine(...)"
                    ],
                    flashcards: [
                        { front: "What is the entry point of a C# console application?", back: "Main() method - static void Main(string[] args)" },
                        { front: "What does 'using System;' do?", back: "Imports a namespace so you don't have to write fully qualified names like System.Console.WriteLine" }
                    ]
                }
            },
            {
                id: 2,
                title: ".NET Fundamentals",
                icon: "⚙️",
                visualType: "flow-diagram",
                content: {
                    overview: "Ever wondered how C# code actually runs? Let's trace the journey from source code to execution! Click on each component to learn more.",
                    dotnetNodes: [
                        {
                            id: 'source',
                            name: 'C# Source Code',
                            subtitle: '.cs files',
                            color: 'from-blue-500 to-blue-600',
                            details: 'This is where you write your C# code. Human-readable text files with .cs extension.',
                            examTip: 'Remember: C# is a high-level language - it needs compilation before execution!'
                        },
                        {
                            id: 'compiler',
                            name: 'C# Compiler',
                            subtitle: 'csc.exe / Roslyn',
                            color: 'from-purple-500 to-purple-600',
                            details: 'The C# compiler (csc.exe or Roslyn) converts your source code into Intermediate Language (IL).',
                            examTip: 'Exam question: "What does the C# compiler produce?" → IL/MSIL code, NOT machine code!'
                        },
                        {
                            id: 'il',
                            name: 'IL / MSIL',
                            subtitle: 'Intermediate Language',
                            color: 'from-orange-500 to-orange-600',
                            details: 'IL (Intermediate Language) is portable bytecode - similar to Java bytecode. It\'s platform-independent!',
                            examTip: 'VERY HIGH FREQUENCY: "IL is portable bytecode that CLR can execute on any platform"'
                        },
                        {
                            id: 'clr',
                            name: 'CLR',
                            subtitle: 'Common Language Runtime',
                            color: 'from-green-500 to-green-600',
                            details: 'CLR is the heart of .NET! It manages: Memory (GC), JIT compilation, Exception handling, Type safety, Security',
                            examTip: 'GUARANTEED QUESTION: "What does CLR stand for and what does it do?"',
                            subComponents: ['GC (Garbage Collector)', 'JIT Compiler', 'Memory Manager', 'Type Checker', 'Exception Handler']
                        },
                        {
                            id: 'jit',
                            name: 'JIT Compiler',
                            subtitle: 'Just-In-Time',
                            color: 'from-pink-500 to-pink-600',
                            details: 'JIT converts IL to native machine code at runtime - optimized for YOUR specific CPU!',
                            examTip: 'Common trap: "When does JIT compilation happen?" → At RUNTIME, not compile time!'
                        },
                        {
                            id: 'machine',
                            name: 'Machine Code',
                            subtitle: 'Native CPU Instructions',
                            color: 'from-red-500 to-red-600',
                            details: 'Finally! Native code that your CPU can execute directly. This is what actually runs.',
                            examTip: 'Remember the journey: C# → IL → Machine Code (two-step compilation)'
                        }
                    ],
                    comparisons: [
                        {
                            term: 'CTS',
                            fullName: 'Common Type System',
                            description: 'Defines ALL types in .NET (int, string, classes, etc.) and how they behave',
                            example: 'Ensures an "int" in C# is the same as "Integer" in VB.NET',
                            examFrequency: 95
                        },
                        {
                            term: 'CLS',
                            fullName: 'Common Language Specification',
                            description: 'A SUBSET of rules for language interoperability',
                            example: 'Languages must follow CLS rules to work together seamlessly',
                            examFrequency: 95
                        }
                    ],
                    keyPoints: [
                        {
                            term: "CLR (Common Language Runtime)",
                            definition: "The runtime environment that executes managed .NET code. Handles memory, garbage collection, exceptions, JIT compilation.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "IL / MSIL",
                            definition: "When you compile C#, it becomes Intermediate Language (not machine code yet). IL is like portable bytecode.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "JIT Compiler",
                            definition: "At runtime, CLR uses Just-In-Time compiler to convert IL → machine code for your CPU.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Managed Code",
                            definition: "Code that runs under CLR (benefits: garbage collection, type safety, etc.)",
                            examFrequency: "High"
                        },
                        {
                            term: "CTS vs CLS",
                            definition: "CTS (Common Type System) = defines .NET types. CLS (Common Language Specification) = subset of rules for language interoperability. Memory trick: CTS = Types, CLS = Language rules",
                            examFrequency: "Very High"
                        }
                    ],
                    examTips: [
                        "MCQs repeatedly ask: CLR, IL/MSIL meaning, JIT conversion",
                        "Managed code definition is commonly tested",
                        "CTS/CLS differences appear in almost every exam",
                        "Cross-platform .NET distributions (Framework vs Core) are asked",
                        "Remember: C# code is compiled TWICE (C# → IL → Machine Code)"
                    ],
                    flashcards: [
                        { front: "What does CLR stand for and what does it do?", back: "Common Language Runtime - executes managed .NET code, handles memory, GC, exceptions, JIT compilation" },
                        { front: "What is IL/MSIL?", back: "Intermediate Language - portable bytecode that C# compiles to (before JIT converts it to machine code)" },
                        { front: "CTS vs CLS - what's the difference?", back: "CTS = Common Type System (defines types). CLS = Common Language Specification (language interop rules)" },
                        { front: "What does JIT do?", back: "Just-In-Time compiler converts IL to machine code at runtime" },
                        { front: "When does JIT compilation happen?", back: "At RUNTIME, not compile time!" }
                    ]
                }
            },
            {
                id: 3,
                title: "Data Types & Memory",
                icon: "💾",
                visualType: "memory-diagram",
                content: {
                    overview: "Understanding where your data lives is crucial! Value types vs Reference types - it's all about the memory.",
                    keyPoints: [
                        {
                            term: "Value Types",
                            definition: "Examples: int, bool, double, struct. Store the actual value. Copying makes a new independent value.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Reference Types",
                            definition: "Examples: string, array, class, List<T>. Store a reference (pointer-like) to heap object. Copying copies the reference, not the object.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Stack vs Heap",
                            definition: "Stack: local variables/call frames (fast). Heap: objects created with 'new' (GC manages). Objects live on heap, references may live on stack.",
                            examFrequency: "High"
                        },
                        {
                            term: "decimal type",
                            definition: "128-bit decimal, best for monetary values. MCQ pattern: 'monetary value' → decimal",
                            examFrequency: "High"
                        },
                        {
                            term: "string type",
                            definition: "Predefined reference type (immutable). Many MCQs ask about string operations and classification.",
                            examFrequency: "High"
                        },
                        {
                            term: "bool default",
                            definition: "Default value for bool fields is false (commonly asked)",
                            examFrequency: "High"
                        }
                    ],
                    codeExample: `// Value type
int x = 5;
int y = x;  // y gets copy of value
y = 10;     // x is still 5

// Reference type
int[] arr1 = {1, 2, 3};
int[] arr2 = arr1;  // arr2 references same array
arr2[0] = 99;       // arr1[0] is now 99 too!`,
                    examTips: [
                        "Reference types are variable length and stored on heap",
                        "Arrays are reference types (common trap question)",
                        "For monetary values, always use decimal",
                        "Default value questions are high-yield"
                    ],
                    flashcards: [
                        { front: "Value type or reference type: int, bool, double?", back: "Value types - store actual values on stack" },
                        { front: "Value type or reference type: string, array, class?", back: "Reference types - store references to heap objects" },
                        { front: "What numeric type for monetary values?", back: "decimal (128-bit, most precise for money calculations)" },
                        { front: "Default value of bool field?", back: "false" }
                    ],
                    numericTypes: [
                        { name: 'byte', bits: 8, usage: 35, range: '0 to 255' },
                        { name: 'short', bits: 16, usage: 45, range: '-32,768 to 32,767' },
                        { name: 'int', bits: 32, usage: 95, range: '~-2B to 2B' },
                        { name: 'long', bits: 64, usage: 60, range: 'Very large numbers' },
                        { name: 'float', bits: 32, usage: 55, range: '~7 digits precision' },
                        { name: 'double', bits: 64, usage: 75, range: '~15 digits precision' },
                        { name: 'decimal', bits: 128, usage: 40, range: '~28 digits (money!)' }
                    ]
                }
            },
            {
                id: 4,
                title: "Variables & Constants",
                icon: "📦",
                visualType: "comparison",
                content: {
                    overview: "Variables hold data that can change. Constants? They're set in stone!",
                    codeExample: `// Declaration
int x;

// Initialization
x = 5;

// Combined
int x = 5;

// Constant (memorize exact form)
const double PI = 3.14;

// var type inference
var name = "Ali";   // inferred as string
var n = 10;         // inferred as int`,
                    keyPoints: [
                        {
                            term: "const syntax",
                            definition: "Must be assigned immediately, can't change later. Format: const type NAME = value;",
                            examFrequency: "Very High"
                        },
                        {
                            term: "var keyword",
                            definition: "Type inference resolved at compile time based on right-hand side value",
                            examFrequency: "High"
                        }
                    ],
                    examTips: [
                        "Exam repeatedly asks the correct constant declaration form",
                        "var is resolved at COMPILE TIME (not runtime)",
                        "Must understand declaration vs initialization difference"
                    ],
                    flashcards: [
                        { front: "Write the syntax for a constant PI with value 3.14", back: "const double PI = 3.14;" },
                        { front: "When is 'var' type resolved?", back: "At compile time based on the right-hand side value" }
                    ]
                }
            },
            {
                id: 5,
                title: "Operators & Expressions",
                icon: "🔢",
                visualType: "expression-tree",
                content: {
                    overview: "The #1 source of 'What's the output?' questions! Master precedence and you'll ace these questions.",
                    codeExample: `// Precedence (* / % before + -)
int x = 7 + 3 * 4 / 2;  // 3*4=12, 12/2=6, 7+6=13

// Pre vs Post increment
int i = 2;
Console.Write(++i);  // 3 (increment then use)
Console.Write(i++);  // 3 (use then increment)
Console.Write(i);    // 4

// String + number concatenation
string a = 2 + 2 + "WELCOME";     // "4WELCOME"
string b = "WELCOME" + 2 + 2;     // "WELCOME22"

// Conditional operator
string s = (x > 0) ? "Pos" : "Neg";`,
                    keyPoints: [
                        {
                            term: "Operator Precedence",
                            definition: "* / % before + -. Parentheses first. This exact pattern appears many times.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "++i vs i++",
                            definition: "++i (pre-increment): increment then use. i++ (post-increment): use then increment. GUARANTEED in exam.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "String concatenation",
                            definition: "Once C# sees a string in +, everything becomes concatenation. SUPER COMMON trap.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Short-circuit evaluation",
                            definition: "&& stops if left is false, || stops if left is true",
                            examFrequency: "Medium"
                        }
                    ],
                    examTips: [
                        "String + number questions appear REPEATEDLY",
                        "++i vs i++ is GUARANTEED",
                        "Precedence questions are common",
                        "Ternary operator (? :) syntax is tested"
                    ],
                    flashcards: [
                        { front: "What is the output: 2 + 2 + \"WELCOME\"", back: "4WELCOME (math first, then concatenation)" },
                        { front: "What is the output: \"WELCOME\" + 2 + 2", back: "WELCOME22 (all concatenation left to right)" },
                        { front: "If i=2, what does Console.Write(++i) output?", back: "3 (pre-increment: increment first, then use)" },
                        { front: "If i=2, what does Console.Write(i++) output?", back: "2 (post-increment: use first, then increment)" }
                    ]
                }
            },
            {
                id: 6,
                title: "Control Flow",
                icon: "🔀",
                visualType: "flowchart",
                content: {
                    overview: "Decision time! Your code needs to make choices - if/else and switch are your tools.",
                    codeExample: `// if/else
if (x > 0) {
    Console.WriteLine("Positive");
} else if (x == 0) {
    Console.WriteLine("Zero");
} else {
    Console.WriteLine("Negative");
}

// switch with default
switch (grade) {
    case 'A':
        Console.WriteLine("Excellent");
        break;
    case 'B':
        Console.WriteLine("Good");
        break;
    default:
        Console.WriteLine("Unknown");
        break;
}`,
                    keyPoints: [
                        {
                            term: "switch default",
                            definition: "default label executes when no case matches. Common exam focus.",
                            examFrequency: "High"
                        },
                        {
                            term: "switch as alternative",
                            definition: "switch is alternative to many if/else statements",
                            examFrequency: "Medium"
                        }
                    ],
                    examTips: [
                        "default label meaning is tested",
                        "switch vs if/else comparison questions",
                        "break statement requirement in switch cases"
                    ],
                    flashcards: [
                        { front: "What does 'default' do in a switch statement?", back: "Executes when no case matches the value" },
                        { front: "When should you use switch over if/else?", back: "When comparing one variable against multiple discrete values" }
                    ]
                }
            },
            {
                id: 7,
                title: "Loops",
                icon: "🔁",
                visualType: "loop-flow",
                content: {
                    overview: "Round and round we go! Loops are GUARANTEED in exams - especially the do-while trap.",
                    codeExample: `// for - best when you know iterations
for (int i = 0; i < 10; i++) {
    Console.WriteLine(i);
}

// while - runs 0 or more times
while (condition) {
    // code
}

// do-while - runs AT LEAST ONCE
do {
    // code
} while (condition);

// Infinite loop example
int z = 0;
while (z >= 0) {
    sum += z;  // z never changes -> infinite!
}

// Fix: update counter
while (z >= 0) {
    sum += z;
    z--;  // or z++, depending on condition
}`,
                    keyPoints: [
                        {
                            term: "do-while",
                            definition: "Runs AT LEAST ONCE (post-test). MCQ: 'Which loop executes at least once?' → do-while",
                            examFrequency: "Very High"
                        },
                        {
                            term: "while",
                            definition: "Runs 0 or more times (pre-test)",
                            examFrequency: "High"
                        },
                        {
                            term: "break vs continue",
                            definition: "break exits loop completely. continue skips to next iteration. MUST KNOW.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Infinite loops",
                            definition: "Caused by counter variable not changing. Fix by updating counter inside loop.",
                            examFrequency: "High"
                        }
                    ],
                    examTips: [
                        "'Which loop executes at least once?' → do-while",
                        "Counter variable controls iterations",
                        "Infinite loop cause and fix questions are common",
                        "break vs continue distinction is tested"
                    ],
                    flashcards: [
                        { front: "Which loop always executes at least once?", back: "do-while loop (condition checked after execution)" },
                        { front: "Difference between break and continue?", back: "break exits the loop completely, continue skips to next iteration" },
                        { front: "What causes an infinite loop?", back: "Counter variable never changes to break the loop condition" }
                    ]
                }
            },
            {
                id: 8,
                title: "String Methods",
                icon: "📝",
                visualType: "method-showcase",
                content: {
                    overview: "FREE POINTS alert! String methods are direct questions - memorize and collect easy marks!",
                    codeExample: `// Length
"Hello".Length  // 5

// Trim - removes whitespace
"  hi  ".Trim()  // "hi"

// ToUpper
"Hello".ToUpper()  // "HELLO"

// IndexOf - returns first index or -1
"Programming".IndexOf('g')  // 3

// Split - used for parsing
string[] words = input.Split(' ');`,
                    keyPoints: [
                        {
                            term: "Length",
                            definition: "Returns the number of characters. Asked directly in exams.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Trim()",
                            definition: "Removes leading/trailing whitespace. Asked directly.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "ToUpper()",
                            definition: "Converts string to uppercase. Asked directly.",
                            examFrequency: "High"
                        },
                        {
                            term: "IndexOf()",
                            definition: "Returns first index (0-based) or -1 if not found. Appears as short question.",
                            examFrequency: "High"
                        },
                        {
                            term: "Split()",
                            definition: "Splits string into array. Used in array input parsing and sentence reversal problems.",
                            examFrequency: "High"
                        }
                    ],
                    examTips: [
                        "These are FREE POINTS - memorize them all",
                        "Length, Trim, ToUpper asked directly",
                        "IndexOf returns -1 when not found (common trap)",
                        "Split() used in coding problems"
                    ],
                    flashcards: [
                        { front: "What does \"Hello\".Length return?", back: "5 (number of characters)" },
                        { front: "What does \"  hi  \".Trim() return?", back: "\"hi\" (removes leading/trailing whitespace)" },
                        { front: "What does \"Programming\".IndexOf('g') return?", back: "3 (first occurrence, 0-based index)" },
                        { front: "What does IndexOf return if character not found?", back: "-1" }
                    ]
                }
            },
            {
                id: 9,
                title: "Arrays (1D) — Basics & Swap",
                icon: "📦",
                visualType: "array-swap",
                content: {
                    overview: "Arrays store a fixed number of elements of the same type. Mastering array operations like swapping is essential for the exam — this exact pattern appears as a 15-mark question!",
                    codeExample: `// Array declaration and initialization
int[] arr = new int[4];          // size 4, default values = 0
int[] arr2 = { 5, 10, 15, 20 };  // initialized directly

// Reading input into array
string[] parts = Console.ReadLine().Split(' ');
for (int i = 0; i < 4; i++)
    arr[i] = int.Parse(parts[i]);

// The classic swap pattern (MEMORIZE THIS!)
int temp = arr[index1];
arr[index1] = arr[index2];
arr[index2] = temp;`,
                    keyPoints: [
                        {
                            term: "0-based indexing",
                            definition: "First element is arr[0], last element is arr[Length - 1]. This trips up many students!",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Length property",
                            definition: "arr.Length gives the number of elements. Not a method — no parentheses!",
                            examFrequency: "High"
                        },
                        {
                            term: "Swap pattern",
                            definition: "Use a temp variable to avoid losing data: temp = a; a = b; b = temp;",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Split() for input",
                            definition: "Console.ReadLine().Split(' ') splits input by spaces into string array",
                            examFrequency: "High"
                        }
                    ],
                    examTips: [
                        "The 3-step swap pattern is GUARANTEED to appear — memorize it!",
                        "Array indexing is 0-based: first element is [0], not [1]",
                        "Use StringSplitOptions.RemoveEmptyEntries to handle extra spaces",
                        "Arrays have fixed size — can't add/remove elements after creation"
                    ],
                    flashcards: [
                        { front: "What is the index of the last element in an array of size n?", back: "n - 1 (because indexing starts at 0)" },
                        { front: "What's wrong with: arr[0] = arr[1]; arr[1] = arr[0];", back: "You lose the original arr[0] value! Need a temp variable." },
                        { front: "How do you get array size?", back: "arr.Length (property, not method — no parentheses)" },
                        { front: "What does Split(' ') do?", back: "Splits a string by spaces into a string array" }
                    ]
                }
            },
            {
                id: 10,
                title: "Jagged Arrays + Row Sums",
                icon: "📊",
                visualType: "jagged-array",
                content: {
                    overview: "A jagged array is an array of arrays where each row can have a different length. The 15-mark question asks you to sum each row — master the nested loop pattern!",
                    codeExample: `// Jagged array declaration (exam style)
int[][] jaggedArray = new int[][]
{
    new int[] {1, 2, 3, 99},
    new int[] {5, 6, 7},
    new int[] {8, 9, 10, 11, 12}
};

// Sum each row (EXACT EXAM PATTERN)
Console.Write("Row sums: ");
for (int i = 0; i < jaggedArray.Length; i++)
{
    int rowSum = 0;
    for (int j = 0; j < jaggedArray[i].Length; j++)
        rowSum += jaggedArray[i][j];

    Console.Write(rowSum);
    if (i < jaggedArray.Length - 1)
        Console.Write(", ");
}`,
                    keyPoints: [
                        {
                            term: "Jagged vs 2D Array",
                            definition: "Jagged: int[][] (rows can differ). 2D: int[,] (rectangular, fixed dimensions).",
                            examFrequency: "High"
                        },
                        {
                            term: "jaggedArray.Length",
                            definition: "Number of ROWS in the jagged array (outer array size)",
                            examFrequency: "Very High"
                        },
                        {
                            term: "jaggedArray[i].Length",
                            definition: "Number of COLUMNS in row i (each row can be different!)",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Nested loops pattern",
                            definition: "Outer loop (i) iterates rows, inner loop (j) iterates columns within each row",
                            examFrequency: "Very High"
                        }
                    ],
                    examTips: [
                        "This exact sum-each-row pattern appears in Part 3!",
                        "Remember: each row has its OWN Length — that's why it's 'jagged'",
                        "Outer loop uses jaggedArray.Length, inner uses jaggedArray[i].Length",
                        "Reset rowSum = 0 at the START of each outer loop iteration"
                    ],
                    flashcards: [
                        { front: "What is a jagged array?", back: "An array of arrays where each row can have a different length" },
                        { front: "How do you get the number of rows in a jagged array?", back: "jaggedArray.Length" },
                        { front: "How do you get the number of columns in row i?", back: "jaggedArray[i].Length (varies per row!)" },
                        { front: "Where should rowSum = 0 be placed?", back: "Inside the outer loop, before the inner loop" }
                    ]
                }
            },
            {
                id: 11,
                title: "Collections: List<T>",
                icon: "📋",
                visualType: "list-operations",
                content: {
                    overview: "List<T> is a dynamic collection that can grow and shrink. Unlike arrays, you can Add() and Remove() elements. The Sort() + indexing question appears directly in the exam!",
                    codeExample: `// Creating a list
List<int> nums = new List<int>();
var list = new List<int> { 5, 1, 4, 2 };

// Common operations
nums.Add(2);                    // Add to end
Console.WriteLine(nums.Count); // Number of elements (4)

// THE EXAM QUESTION:
var list = new List<int> { 5, 1, 4, 2 };
list.Sort();                   // becomes [1, 2, 4, 5]
Console.WriteLine(list[2]);    // Output: 4`,
                    keyPoints: [
                        {
                            term: "Add() method",
                            definition: "Adds element to the END of the list. List grows automatically.",
                            examFrequency: "High"
                        },
                        {
                            term: "Count property",
                            definition: "Returns number of elements. Note: Count (not Length like arrays!)",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Sort() method",
                            definition: "Sorts elements in ascending order. Modifies the original list.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Indexing [i]",
                            definition: "Access element at index i. Still 0-based like arrays!",
                            examFrequency: "Very High"
                        }
                    ],
                    examTips: [
                        "This EXACT question appears: Sort() then access index",
                        "After Sort(): [5,1,4,2] becomes [1,2,4,5]",
                        "list[2] after sorting = 4 (third element, 0-indexed)",
                        "List uses Count, Array uses Length — don't confuse them!"
                    ],
                    flashcards: [
                        { front: "After list.Sort() on {5,1,4,2}, what is list[2]?", back: "4 (sorted: [1,2,4,5], index 2 = third element)" },
                        { front: "List vs Array: which can change size?", back: "List can grow/shrink with Add()/Remove(). Array is fixed size." },
                        { front: "How to get list size?", back: "list.Count (property, not Length!)" },
                        { front: "What does Sort() do?", back: "Sorts elements in ascending order (smallest first)" }
                    ]
                }
            },
            {
                id: 12,
                title: "Methods: ref vs out",
                icon: "🔗",
                visualType: "ref-vs-out",
                content: {
                    overview: "Both ref and out pass parameters by reference, but they have key differences that the exam tests directly. This is a guaranteed short-answer question!",
                    codeExample: `// ref - MUST be initialized before passing
static void AddOne(ref int x)
{
    x = x + 1;  // May modify
}

int a = 5;        // ✓ Must initialize
AddOne(ref a);    // a is now 6

// out - does NOT need initialization
static void GetValues(out int x)
{
    x = 10;  // MUST assign before return
}

int b;            // Uninitialized OK!
GetValues(out b); // b is now 10`,
                    keyPoints: [
                        {
                            term: "ref keyword",
                            definition: "Variable MUST be initialized before passing. Method may modify it.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "out keyword",
                            definition: "Variable does NOT need initialization. Method MUST assign before returning.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Pass by reference",
                            definition: "Both ref and out pass the actual variable location, not a copy",
                            examFrequency: "High"
                        },
                        {
                            term: "Multiple return values",
                            definition: "out parameters are commonly used to return multiple values from a method",
                            examFrequency: "Medium"
                        }
                    ],
                    examTips: [
                        "MEMORIZE: ref requires init BEFORE, out requires assign INSIDE",
                        "MCQ: 'Which keyword for multiple return values?' → out",
                        "Both keywords must appear at call site AND method signature",
                        "Memory trick: ref = 'referencing existing', out = 'outputting new'"
                    ],
                    flashcards: [
                        { front: "ref vs out: which requires initialization before passing?", back: "ref — variable must have a value before the call" },
                        { front: "ref vs out: which requires assignment inside the method?", back: "out — method MUST assign a value before returning" },
                        { front: "Can you pass an uninitialized variable with ref?", back: "NO! ref requires the variable to be initialized first" },
                        { front: "Can you pass an uninitialized variable with out?", back: "YES! That's the whole point — method will assign it" }
                    ]
                }
            },
            {
                id: 13,
                title: "Exceptions: try/catch",
                icon: "⚠️",
                visualType: "exception-flow",
                content: {
                    overview: "Exception handling prevents your program from crashing when errors occur. The salary problem uses FormatException handling, and LibraryBook throws InvalidOperationException.",
                    codeExample: `// try-catch with FormatException (Salary Problem)
try
{
    double hours = double.Parse(Console.ReadLine());
    // Process valid input...
}
catch (FormatException)
{
    Console.WriteLine("Invalid input! Please enter numeric values.");
}

// Throwing exceptions (LibraryBook Pattern)
if (IsCheckedOut)
    throw new InvalidOperationException(
        "Book is already checked out.");`,
                    keyPoints: [
                        {
                            term: "try block",
                            definition: "Wraps code that might throw an exception. If exception occurs, jumps to catch.",
                            examFrequency: "High"
                        },
                        {
                            term: "catch block",
                            definition: "Handles specific exception types. Can have multiple catch blocks for different types.",
                            examFrequency: "High"
                        },
                        {
                            term: "FormatException",
                            definition: "Thrown when Parse() can't convert string to number (e.g., parsing 'abc' as int)",
                            examFrequency: "Very High"
                        },
                        {
                            term: "throw keyword",
                            definition: "Creates and throws a new exception. Used for validation in methods.",
                            examFrequency: "High"
                        }
                    ],
                    examTips: [
                        "FormatException for invalid Parse() input appears in salary problem",
                        "InvalidOperationException for 'operation not valid' scenarios",
                        "throw new Exception() creates a new exception object",
                        "catch block only runs if exception type matches"
                    ],
                    flashcards: [
                        { front: "When does FormatException occur?", back: "When Parse() can't convert the string (e.g., int.Parse('abc'))" },
                        { front: "What does try-catch do?", back: "try wraps risky code, catch handles the exception if one occurs" },
                        { front: "How do you throw your own exception?", back: "throw new ExceptionType('message');" },
                        { front: "When to use InvalidOperationException?", back: "When an operation isn't valid for the current state" }
                    ]
                }
            },
            {
                id: 14,
                title: "OOP: LibraryBook Class",
                icon: "📚",
                visualType: "oop-class",
                content: {
                    overview: "This is the BIG 30-mark question! You need to create a LibraryBook class with properties, constructor, methods, and validation. Master this exact structure.",
                    codeExample: `public class LibraryBook
{
    // Properties with different accessors
    public string ISBN { get; }              // read-only
    public string Title { get; set; }        // read/write
    public bool IsCheckedOut { get; private set; } // read outside, write inside

    // Constructor
    public LibraryBook(string isbn, string title)
    {
        ISBN = isbn;
        Title = title;
        IsCheckedOut = false;
    }

    // Methods with validation
    public void CheckOut()
    {
        if (IsCheckedOut)
            throw new InvalidOperationException("Book is already checked out.");
        IsCheckedOut = true;
    }

    public void ReturnBook()
    {
        if (!IsCheckedOut)
            throw new InvalidOperationException("Book is not checked out.");
        IsCheckedOut = false;
    }

    public string DisplayStatus()
    {
        string status = IsCheckedOut ? "Checked Out" : "Available";
        return $"ISBN: {ISBN}, Title: {Title}, Status: {status}";
    }
}`,
                    keyPoints: [
                        {
                            term: "{ get; } only",
                            definition: "Read-only property. Can only be set in constructor or initializer.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "{ get; set; }",
                            definition: "Read/write property. Can be read and modified from anywhere.",
                            examFrequency: "High"
                        },
                        {
                            term: "{ get; private set; }",
                            definition: "Read anywhere, but only writable from inside the class.",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Default access modifier",
                            definition: "Class members without access modifier default to PRIVATE.",
                            examFrequency: "High"
                        }
                    ],
                    examTips: [
                        "This exact pattern is worth 30 marks — memorize the structure!",
                        "IsCheckedOut uses 'private set' for internal state changes",
                        "Validation guard: check state BEFORE performing operation",
                        "String interpolation: $\"text {variable}\" for DisplayStatus"
                    ],
                    flashcards: [
                        { front: "What's the default access modifier for class members?", back: "private (if not specified)" },
                        { front: "Difference between { get; } and { get; private set; }?", back: "get; = constructor only. private set; = writable inside class" },
                        { front: "Why throw exception in CheckOut() if already checked out?", back: "Validation! Prevents invalid state changes." },
                        { front: "What does $ before a string do?", back: "String interpolation — allows {variable} inside the string" }
                    ]
                }
            },
            {
                id: 15,
                title: "Polymorphism: virtual/override",
                icon: "🔀",
                visualType: "polymorphism",
                content: {
                    overview: "Polymorphism allows derived classes to provide their own implementation of base class methods. The exam shows the Animal/Dog example and asks 'What is the output?' — this is dynamic dispatch!",
                    codeExample: `// Base class with virtual method
public class Animal
{
    public virtual void Speak() => Console.WriteLine("Animal sound");
}

// Derived class overrides the method
public class Dog : Animal
{
    public override void Speak() => Console.WriteLine("Bark");
}

// THE EXAM QUESTION:
Animal myPet = new Dog();  // Variable type: Animal, Object type: Dog
myPet.Speak();             // Output: "Bark"

// WHY? Because virtual methods use DYNAMIC DISPATCH
// The ACTUAL object type (Dog) determines which method runs!`,
                    keyPoints: [
                        {
                            term: "virtual keyword",
                            definition: "In base class — marks method as 'can be overridden by derived classes'",
                            examFrequency: "Very High"
                        },
                        {
                            term: "override keyword",
                            definition: "In derived class — provides new implementation for virtual method",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Dynamic dispatch",
                            definition: "At runtime, the ACTUAL object type determines which method runs, not the variable type",
                            examFrequency: "Very High"
                        },
                        {
                            term: "Inheritance (: base)",
                            definition: "class Dog : Animal means Dog inherits from Animal",
                            examFrequency: "High"
                        }
                    ],
                    examTips: [
                        "THE OUTPUT IS DETERMINED BY THE ACTUAL OBJECT TYPE!",
                        "Animal myPet = new Dog() → myPet.Speak() prints 'Bark'",
                        "virtual goes in base class, override goes in derived class",
                        "Without virtual/override, the base class method would run"
                    ],
                    flashcards: [
                        { front: "Animal myPet = new Dog(); myPet.Speak(); — What's the output?", back: "Bark — because the actual object is a Dog, not just an Animal" },
                        { front: "What does 'virtual' mean?", back: "Base class method that CAN BE overridden by derived classes" },
                        { front: "What does 'override' mean?", back: "Derived class is REPLACING the base class implementation" },
                        { front: "What is dynamic dispatch?", back: "Runtime chooses method based on actual object type, not variable type" }
                    ]
                }
            }
        ]
