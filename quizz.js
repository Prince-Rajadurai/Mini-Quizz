document.getElementById("start").addEventListener("click", function () {
    document.getElementById("home").style.display = "none";
    document.getElementById("types").style.display = "block";
});
let round = 0;
let ans = "";
let index = 0;
let right = 0;
let ques;
let opt;
document.getElementById("types").addEventListener("click", function (e) {
    if (e.target.innerText == "HTML") {
        document.getElementById("types").style.display = "none";
        document.getElementById("quiz-page").style.display = "flex";
        document.getElementById("complete").style.width = 0;
        ques = quesHTML;
        opt = optionHTML;
        index = 0;
        round = 0;
        right = 0;
        print();
    } else if (e.target.innerText == "CSS") {
        document.getElementById("types").style.display = "none";
        document.getElementById("quiz-page").style.display = "flex";
        document.getElementById("complete").style.width = 0;
        ques = quesCSS;
        opt = optionCSS;
        index = 0;
        round = 0;
        right = 0;
        print();
    } else if (e.target.innerText == "JavaScript") {
        document.getElementById("types").style.display = "none";
        document.getElementById("quiz-page").style.display = "flex";
        document.getElementById("complete").style.width = 0;
        ques = quesJS;
        opt = optionJS;
        index = 0;
        round = 0;
        right = 0;
        print();
    } else if (e.target.innerText == "Accessibility") {
        document.getElementById("types").style.display = "none";
        document.getElementById("complete").style.width = 0;
        document.getElementById("quiz-page").style.display = "flex";
        ques = quesAccess;
        opt = optionAccess;
        index = 0;
        round = 0;
        right = 0;
        print();
    }
});

function print() {
    document.getElementById("ques-no").innerText = index + 1;
    document.getElementById("ques-quiz").innerText = ques[shuf2[index]];
    console.log(opt);
    for (let i = 0; i < 4; i++) {
        console.log(opt[shuf2[index]][shuf[i]]);
        document.getElementById(`opt${i + 1}`).innerText = opt[shuf2[index]][shuf[i]];
    }
    ans = opt[shuf2[index]][4];
    index++;
    shuf = shuf.sort(() => Math.random() - 0.5);
    round++;
    if (round == 11) {
        document.getElementById("face").src = faces[Math.floor(right / 2) - 1];
        document.getElementById("right-ans").innerText = right;
        document.getElementById("result-page").style.display = "flex";
        document.getElementById("quiz-page").style.display = "none";
    }
}


let quesHTML = ["What does HTML stand for?",
    "Which tag is used to define the document type in HTML5?",
    "Which HTML tag is used to create a form?",
    "Which HTML tag is used for the largest heading?",
    "Which HTML tag is used to create a hyperlink?",
    "Which attribute is used to provide a unique name to an HTML element?",
    "Which attribute is used to disable an input field?",
    "Which tag is for an image?",
    "What is the correct tag for a line break?",
    "Which attribute ensures an input field must be filled out before submitting a form?",
    "<div> tag is a Semantic tag or Non-semantic tag?"
]

let shuf = [0, 1, 2, 3];
let shuf2 = [];
for (let i = 0; i < quesHTML.length; i++) {
    shuf2.push(i);
}
shuf2 = shuf2.sort(() => Math.random() - 0.5);

shuf = shuf.sort(() => Math.random() - 0.5);


console.log(shuf);
console.log(shuf2);




let optionHTML = [
    [
        "Hyper Trainer Marking Language",
        "Hyper Text Markup Language",
        "High Text Making Language",
        "Hyper Text Marketing Language",
        "Hyper Text Markup Language"
    ],
    [
        "html",
        "head",
        "Doctype",
        "body",
        "Doctype"
    ],
    [
        "<input>",
        "<form>",
        "<action>",
        "<submit>",
        "<form>",
    ],
    [
        "<h1>",
        "<h6>",
        "<head>",
        "<big>",
        "<h1>"
    ],
    [
        "<href>",
        "<link>",
        "<anchor>",
        "<a>",
        "<a>"
    ],
    [
        "class",
        "name",
        "unique",
        "id",
        "id"
    ],
    [
        "inactive",
        "disabled",
        "readonly",
        "off",
        "disabled"
    ],
    [
        "<picture>",
        "<src>",
        "<img>",
        "<image>",
        "<img>"
    ],
    [
        "<newline>",
        "<break>",
        "<br>",
        "<line>",
        "<br>"
    ],
    [
        "needed",
        "required",
        "validate",
        "must",
        "required"
    ],
    [
        "Semantic",
        "Non-semantic",
        "Both",
        "None of the above",
        "Non-semantic"
    ]
];




document.getElementById("options").addEventListener("click", function (e) {
    console.log(e.target.innerText == ans);
    if (e.target.classList == "opt") {
        if (e.target.innerText == ans) {
            e.target.style.backgroundColor = "#69D314";
            e.target.style.color = "white";
            right++;
            setTimeout(() => {
                print();
                e.target.style.backgroundColor = "transparent";
                e.target.addEventListener("mouseenter", function () {
                    e.target.style.backgroundColor = "white";
                    e.target.style.color = "black";
                });
                e.target.addEventListener("mouseleave", function () {
                    e.target.style.backgroundColor = "transparent";
                    e.target.style.color = "white";
                });
            }, 1000);
        } else {
            e.target.style.backgroundColor = "red";
            e.target.style.color = "white";
            e.target.classList.add("wrong-ans");
            setTimeout(() => {
                print();
                e.target.classList.remove("wrong-ans");
                e.target.style.backgroundColor = "transparent";
                e.target.addEventListener("mouseenter", function () {
                    e.target.style.backgroundColor = "white";
                    e.target.style.color = "black";
                });
                e.target.addEventListener("mouseleave", function () {
                    e.target.style.backgroundColor = "transparent";
                    e.target.style.color = "white";
                });
            }, 750);
        }
        
        for (let i = 1; i <= 100; i++) {
            setTimeout(() => {
                let bar = document.getElementById("complete");
                let currentWidth = parseFloat(bar.style.width) || 0; // convert "30%" to 30
                bar.style.width = `${currentWidth + 0.1}%`; // add 0.1%
            }, 10 * i);
        }
        
    }
});







let faces = [
    "result-faces (1).jpg",
    "result-faces (2).jpg",
    "result-faces (3).jpg",
    "result-faces (4).jpg",
    "result-faces (5).jpg",
]


document.getElementById("menu").addEventListener("click", function () {
    document.getElementById("result-page").style.display = "none";
    document.getElementById("types").style.display = "block";
})

let optionCSS = [
    [
        "Cascading Style Sheets",
        "Creative Style System",
        "Colorful Styling Syntax",
        "Computer Style Sheet",
        "Cascading Style Sheets"
    ],
    [
        "<style>",
        "<css>",
        "<script>",
        "<design>",
        "<style>"
    ],
    [
        "font-color",
        "color",
        "text-color",
        "font-style",
        "color"
    ],
    [
        "background-style",
        "bgcolor",
        "background-color",
        "color-background",
        "background-color"
    ],
    [
        "font-size",
        "text-size",
        "font-height",
        "text-font",
        "font-size"
    ],
    [
        "id",
        "class",
        "tag",
        "element",
        "class"
    ],
    [
        "margin",
        "spacing",
        "gap",
        "padding",
        "padding"
    ],
    [
        "position: fixed;",
        "position: static;",
        "position: absolute;",
        "position: relative;",
        "position: absolute;"
    ],
    [
        "z-index",
        "display",
        "overflow",
        "visibility",
        "z-index"
    ],
    [
        "opacity",
        "display: none",
        "visibility",
        "hidden",
        "display: none"
    ],
    [
        "transition",
        "animation",
        "transform",
        "motion",
        "animation"
    ]
];

let quesCSS = [
    "What does CSS stand for?",
    "Which HTML tag is used to include internal CSS?",
    "Which property is used to change the text color of an element?",
    "Which property changes the background color of an element?",
    "Which property controls the size of text?",
    "Which selector is used to select elements with a specific class?",
    "Which property adds space inside the border of an element?",
    "Which position value places an element relative to its first positioned ancestor?",
    "Which property controls the stack order of elements?",
    "Which CSS property hides an element completely from the page?",
    "Which CSS property is used to create animations?"
];


let optionJS = [
    [
        "Java Sequence",
        "Just Script",
        "JavaScript",
        "JScript",
        "JavaScript"
    ],
    [
        "<script>",
        "<js>",
        "<code>",
        "<javascript>",
        "<script>"
    ],
    [
        "var",
        "let",
        "const",
        "All of the above",
        "All of the above"
    ],
    [
        "print()",
        "display()",
        "console.log()",
        "echo()",
        "console.log()"
    ],
    [
        "Array",
        "String",
        "Number",
        "Object",
        "Object"
    ],
    [
        "==",
        "===",
        "=",
        "!=",
        "==="
    ],
    [
        "if/else",
        "switch",
        "for",
        "while",
        "switch"
    ],
    [
        "function myFunc() {}",
        "def myFunc() {}",
        "create myFunc() {}",
        "make function myFunc()",
        "function myFunc() {}"
    ],
    [
        "push()",
        "pop()",
        "append()",
        "insert()",
        "push()"
    ],
    [
        "parseInt()",
        "int()",
        "toInteger()",
        "Number.parse()",
        "parseInt()"
    ],
    [
        "NaN",
        "null",
        "undefined",
        "false",
        "undefined"
    ]
    

];
let quesJS = [
    "What does JS stand for?",
    "Which HTML tag is used to include JavaScript code?",
    "Which keyword is used to declare variables in JavaScript?",
    "Which function is used to print output to the console?",
    "Which data type can store multiple key-value pairs?",
    "Which operator checks both value and type equality?",
    "Which statement is used to perform different actions based on different conditions?",
    "Which is the correct syntax to declare a function in JavaScript?",
    "Which array method adds a new element to the end of an array?",
    "Which function converts a string to an integer?",
    "What is the default value of an uninitialized variable in JavaScript?"

];

let optionAccess = [
    [
        "Keyboard",
        "Screen",
        "Voice",
        "Mouse",
        "Keyboard"
    ],
    [
        "alt",
        "src",
        "title",
        "aria",
        "alt"
    ],
    [
        "Speed",
        "SEO",
        "Usability",
        "Design",
        "Usability"
    ],
    [
        "aria-label",
        "alt",
        "name",
        "role",
        "aria-label"
    ],
    [
        "aria-hide",
        "aria-hidden",
        "hidden",
        "none",
        "aria-hidden"
    ],
    [
        "index",
        "tab",
        "tabindex",
        "order",
        "tabindex"
    ],
    [
        "id",
        "role",
        "class",
        "type",
        "role"
    ],
    [
        "label",
        "legend",
        "caption",
        "title",
        "label"
    ],
    [
        "Style",
        "Describe",
        "Hide",
        "Move",
        "Describe"
    ],
    [
        "Color",
        "Font",
        "Contrast",
        "Size",
        "Contrast"
    ],
    [
        "Reader",
        "Recorder",
        "Picker",
        "Scanner",
        "Reader"
    ]
];

let quesAccess = [
    "Which input method is essential for accessibility?",
    "Which attribute gives alternate text for an image?",
    "What does accessibility mainly improve?",
    "Which ARIA tag adds a text label?",
    "Which ARIA tag hides content from screen readers?",
    "Which attribute controls tab order?",
    "Which attribute tells the role of an element?",
    "Which tag connects input with text?",
    "What does alt text do for an image?",
    "What improves text visibility on screen?",
    "Which tool reads content aloud for users?"
];

