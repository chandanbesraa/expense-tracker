(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/src/utils/sample-data.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "generateSampleExpenses": (()=>generateSampleExpenses)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__ = __turbopack_context__.i("[project]/node_modules/uuid/dist/esm-browser/v4.js [app-client] (ecmascript) <export default as v4>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$subMonths$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/subMonths.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$subYears$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/subYears.mjs [app-client] (ecmascript)");
;
;
/**
 * Generate a random number between min and max (inclusive)
 */ function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
/**
 * Pick a random item from an array
 */ function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}
/**
 * Generate a random date between start and now
 */ function randomDate(start, end = new Date()) {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}
/**
 * Get a random description for a category
 */ function getDescriptionForCategory(category) {
    const descriptions = {
        Food: [
            'Grocery shopping',
            'Restaurant dinner',
            'Chai and snacks',
            'Lunch at office canteen',
            'Food delivery',
            'Street food',
            'Sweets and desserts',
            'Family dinner'
        ],
        Transportation: [
            'Petrol/Diesel',
            'Auto ride',
            'Cab booking',
            'Metro card recharge',
            'Bus pass',
            'Bike service',
            'Parking fee',
            'Toll payment'
        ],
        Housing: [
            'Monthly rent',
            'Home loan EMI',
            'Property maintenance',
            'Electricity bill',
            'Home repairs',
            'New furniture',
            'Maid service',
            'Home decor'
        ],
        Entertainment: [
            'Movie tickets',
            'OTT subscription',
            'Music streaming',
            'Gaming',
            'Mall visit',
            'Amusement park',
            'Concert tickets',
            'Books purchase'
        ],
        Shopping: [
            'Clothing purchase',
            'Electronics',
            'Online shopping',
            'Mobile accessories',
            'Footwear',
            'Gifts',
            'Festival shopping',
            'Household items'
        ],
        Utilities: [
            'Electricity bill',
            'Water bill',
            'Broadband',
            'Mobile recharge',
            'Gas cylinder',
            'DTH recharge',
            'Society charges',
            'Security services'
        ],
        Health: [
            'Doctor consultation',
            'Medicines',
            'Dental checkup',
            'Eye checkup',
            'Gym membership',
            'Health insurance',
            'Therapy session',
            'Vitamins and supplements'
        ],
        Education: [
            'Tuition fees',
            'School books',
            'Online course',
            'Coaching classes',
            'Study materials',
            'Exam fees',
            'Workshop fee',
            'Education loan EMI'
        ],
        Travel: [
            'Hotel booking',
            'Flight tickets',
            'Train tickets',
            'Travel insurance',
            'Vacation package',
            'Tour booking',
            'Souvenirs',
            'Baggage fee'
        ],
        Other: [
            'Charity donation',
            'Pet care',
            'Bank charges',
            'Tax payment',
            'Legal service',
            'Subscription service',
            'Festival expenses',
            'Miscellaneous'
        ]
    };
    return randomItem(descriptions[category]);
}
/**
 * Generate a realistic amount for a category in Indian Rupees
 */ function getAmountForCategory(category) {
    const ranges = {
        Food: [
            200,
            2000
        ],
        Transportation: [
            100,
            1500
        ],
        Housing: [
            5000,
            30000
        ],
        Entertainment: [
            300,
            3000
        ],
        Shopping: [
            500,
            7000
        ],
        Utilities: [
            800,
            5000
        ],
        Health: [
            500,
            10000
        ],
        Education: [
            1000,
            20000
        ],
        Travel: [
            2000,
            30000
        ],
        Other: [
            200,
            5000
        ]
    };
    const [min, max] = ranges[category];
    // Generate a random amount with 2 decimal places
    return Number.parseFloat((Math.random() * (max - min) + min).toFixed(2));
}
function generateSampleExpenses(count = 50) {
    const now = new Date();
    const startDate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$subYears$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subYears"])(now, 1) // Generate data for the past year
    ;
    const categories = [
        'Food',
        'Transportation',
        'Housing',
        'Entertainment',
        'Shopping',
        'Utilities',
        'Health',
        'Education',
        'Travel',
        'Other'
    ];
    // Make dates somewhat realistic by creating recurring monthly expenses
    const expenses = [];
    // Add some recurring monthly expenses (rent, utilities, etc)
    for(let i = 0; i < 12; i++){
        const monthDate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$subMonths$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subMonths"])(now, i);
        // Rent/Mortgage
        expenses.push({
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
            amount: randomNumber(15000, 35000),
            description: 'Monthly rent',
            category: 'Housing',
            date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 1).toISOString(),
            createdAt: new Date(monthDate.getFullYear(), monthDate.getMonth(), 1).toISOString()
        });
        // Utilities (electricity, water, internet)
        expenses.push({
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
            amount: randomNumber(1500, 4000),
            description: 'Electricity bill',
            category: 'Utilities',
            date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 5).toISOString(),
            createdAt: new Date(monthDate.getFullYear(), monthDate.getMonth(), 5).toISOString()
        });
        // Mobile recharge
        expenses.push({
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
            amount: randomNumber(300, 999),
            description: 'Mobile recharge',
            category: 'Utilities',
            date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 10).toISOString(),
            createdAt: new Date(monthDate.getFullYear(), monthDate.getMonth(), 10).toISOString()
        });
        // OTT subscription
        expenses.push({
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
            amount: randomNumber(199, 999),
            description: 'OTT subscription',
            category: 'Entertainment',
            date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 15).toISOString(),
            createdAt: new Date(monthDate.getFullYear(), monthDate.getMonth(), 15).toISOString()
        });
    }
    // Add random expenses to reach the count
    const remainingCount = Math.max(0, count - expenses.length);
    for(let i = 0; i < remainingCount; i++){
        const category = randomItem(categories);
        const date = randomDate(startDate);
        expenses.push({
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
            amount: getAmountForCategory(category),
            description: getDescriptionForCategory(category),
            category,
            date: date.toISOString(),
            createdAt: date.toISOString()
        });
    }
    // Sort by date (most recent first)
    return expenses.sort((a, b)=>new Date(b.date).getTime() - new Date(a.date).getTime());
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/context/expense-context.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "ExpenseProvider": (()=>ExpenseProvider),
    "useExpenses": (()=>useExpenses)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__ = __turbopack_context__.i("[project]/node_modules/uuid/dist/esm-browser/v4.js [app-client] (ecmascript) <export default as v4>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$startOfMonth$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/startOfMonth.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$endOfMonth$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/endOfMonth.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$parseISO$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/parseISO.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$isWithinInterval$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/isWithinInterval.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$sample$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/sample-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const ExpenseContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const ExpenseProvider = ({ children })=>{
    _s();
    const [expenses, setExpenses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isInitialized, setIsInitialized] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [monthlyBudget, setMonthlyBudget] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [yearlyBudget, setYearlyBudget] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExpenseProvider.useEffect": ()=>{
            const storedExpenses = localStorage.getItem("expenses");
            const storedMonthlyBudget = localStorage.getItem("monthlyBudget");
            const storedYearlyBudget = localStorage.getItem("yearlyBudget");
            if (storedExpenses) {
                setExpenses(JSON.parse(storedExpenses));
            } else {
                const sampleData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$sample$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateSampleExpenses"])(50);
                setExpenses(sampleData);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"])("Welcome to Expense Tracker!", {
                    description: "Sample data has been loaded to help you get started.",
                    duration: 5000
                });
            }
            if (storedMonthlyBudget) setMonthlyBudget(parseFloat(storedMonthlyBudget));
            if (storedYearlyBudget) setYearlyBudget(parseFloat(storedYearlyBudget));
            setIsInitialized(true);
        }
    }["ExpenseProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExpenseProvider.useEffect": ()=>{
            if (isInitialized) {
                localStorage.setItem("expenses", JSON.stringify(expenses));
            }
        }
    }["ExpenseProvider.useEffect"], [
        expenses,
        isInitialized
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExpenseProvider.useEffect": ()=>{
            if (isInitialized) {
                localStorage.setItem("monthlyBudget", monthlyBudget.toString());
                localStorage.setItem("yearlyBudget", yearlyBudget.toString());
            }
        }
    }["ExpenseProvider.useEffect"], [
        monthlyBudget,
        yearlyBudget,
        isInitialized
    ]);
    const setBudgets = (monthly, yearly)=>{
        setMonthlyBudget(monthly);
        setYearlyBudget(yearly);
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Budgets saved successfully.");
    };
    const addExpense = (expense)=>{
        const newExpense = {
            ...expense,
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2d$browser$2f$v4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
            createdAt: new Date().toISOString()
        };
        setExpenses((prev)=>[
                ...prev,
                newExpense
            ]);
    };
    const deleteExpense = (id)=>{
        setExpenses((prev)=>prev.filter((expense)=>expense.id !== id));
    };
    const updateExpense = (updatedExpense)=>{
        setExpenses((prev)=>prev.map((expense)=>expense.id === updatedExpense.id ? updatedExpense : expense));
    };
    const getExpenseSummary = (from, to)=>{
        const currentDate = new Date();
        const startDate = from || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$startOfMonth$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["startOfMonth"])(currentDate);
        const endDate = to || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$endOfMonth$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["endOfMonth"])(currentDate);
        const filteredExpenses = expenses.filter((expense)=>{
            const expenseDate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$parseISO$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseISO"])(expense.date);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$isWithinInterval$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isWithinInterval"])(expenseDate, {
                start: startDate,
                end: endDate
            });
        });
        const totalAmount = filteredExpenses.reduce((sum, expense)=>sum + expense.amount, 0);
        const categoryBreakdown = filteredExpenses.reduce((acc, expense)=>{
            acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
            return acc;
        }, {});
        const allCategories = [
            "Food",
            "Transportation",
            "Housing",
            "Entertainment",
            "Shopping",
            "Utilities",
            "Health",
            "Education",
            "Travel",
            "Other"
        ];
        for (const category of allCategories){
            if (!(category in categoryBreakdown)) {
                categoryBreakdown[category] = 0;
            }
        }
        return {
            totalAmount,
            categoryBreakdown,
            dateRange: {
                from: startDate.toISOString(),
                to: endDate.toISOString()
            }
        };
    };
    const loadSampleData = ()=>{
        const sampleData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$sample$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateSampleExpenses"])(50);
        setExpenses(sampleData);
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Sample data loaded successfully!");
    };
    const clearAllData = ()=>{
        if (window.confirm("Are you sure you want to clear all expense data?")) {
            setExpenses([]);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("All expense data has been cleared");
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ExpenseContext.Provider, {
        value: {
            expenses,
            addExpense,
            deleteExpense,
            updateExpense,
            getExpenseSummary,
            loadSampleData,
            clearAllData,
            monthlyBudget,
            yearlyBudget,
            setBudgets
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/expense-context.tsx",
        lineNumber: 168,
        columnNumber: 5
    }, this);
};
_s(ExpenseProvider, "dazwUG459psTcXyVAMOCUTtAuPY=");
_c = ExpenseProvider;
const useExpenses = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ExpenseContext);
    if (context === undefined) {
        throw new Error("useExpenses must be used within an ExpenseProvider");
    }
    return context;
};
_s1(useExpenses, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "ExpenseProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/sonner.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Toaster": (()=>Toaster)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const Toaster = ({ ...props })=>{
    _s();
    const { theme = "system" } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toaster"], {
        theme: theme,
        className: "toaster group",
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                description: "group-[.toast]:text-muted-foreground",
                actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
            }
        },
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/sonner.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
};
_s(Toaster, "EriOrahfenYKDCErPq+L6926Dw4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"]
    ];
});
_c = Toaster;
;
var _c;
__turbopack_context__.k.register(_c, "Toaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=src_a5b85080._.js.map