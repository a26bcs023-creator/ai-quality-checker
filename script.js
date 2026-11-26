
// =====================================
// AI PROMPT QUALITY CHECKER
// JavaScript Functionality
// =====================================


// Get HTML elements

const promptInput = document.getElementById("promptInput");

const checkBtn = document.getElementById("checkBtn");

const sampleBtn = document.getElementById("sampleBtn");

const clearBtn = document.getElementById("clearBtn");

const scoreElement = document.getElementById("score");

const ratingElement = document.getElementById("rating");

const ratingDescription = document.getElementById("ratingDescription");

const progressFill = document.getElementById("progressFill");

const progressText = document.getElementById("progressText");

const componentResults = document.getElementById("componentResults");

const suggestions = document.getElementById("suggestions");

const errorMessage = document.getElementById("errorMessage");


// =====================================
// KEYWORDS FOR FIVE COMPONENTS
// =====================================

const components = {

    role: {
        keywords: [
            "act as",
            "you are",
            "as an expert",
            "as a teacher",
            "as a student",
            "as a professional",
            "role",
            "assume the role"
        ],

        suggestion:
            "Add a role. Example: Act as an experienced teacher or expert."
    },

    task: {
        keywords: [
            "explain",
            "write",
            "create",
            "generate",
            "summarize",
            "analyze",
            "describe",
            "compare",
            "discuss",
            "prepare",
            "develop",
            "solve",
            "task"
        ],

        suggestion:
            "Clearly mention the task. Example: Explain artificial intelligence with practical examples."
    },

    context: {
        keywords: [
            "context",
            "background",
            "college student",
            "undergraduate",
            "beginner",
            "for students",
            "for college",
            "i am",
            "my project",
            "my assignment",
            "audience",
            "target audience"
        ],

        suggestion:
            "Provide context. Example: I am a college student preparing an assignment."
    },

    constraints: {
        keywords: [
            "must",
            "should",
            "do not",
            "don't",
            "avoid",
            "limit",
            "maximum",
            "minimum",
            "within",
            "constraints",
            "simple language",
            "less than",
            "no more than"
        ],

        suggestion:
            "Add constraints. Example: Use simple language, avoid technical terms, and keep the answer under 500 words."
    },

    outputFormat: {
        keywords: [
            "bullet points",
            "bullet",
            "table",
            "json",
            "paragraph",
            "headings",
            "steps",
            "list",
            "format",
            "structure",
            "output",
            "markdown",
            "report",
            "numbered"
        ],

        suggestion:
            "Specify the output format. Example: Present the answer using headings and bullet points."
    }

};


// =====================================
// COMPONENT DISPLAY NAMES
// =====================================

const displayNames = {

    role: "Role",

    task: "Task",

    context: "Context",

    constraints: "Constraints",

    outputFormat: "Output Format"

};


// =====================================
// CHECK PROMPT FUNCTION
// =====================================

function checkPrompt() {

    const prompt = promptInput.value.trim();

    // Validate empty input

    if (prompt === "") {

        errorMessage.textContent =
            "⚠️ Please enter a prompt before checking.";

        promptInput.focus();

        return;
    }

    errorMessage.textContent = "";

    // Convert prompt to lowercase
    // This makes keyword detection case insensitive

    const lowerPrompt = prompt.toLowerCase();

    let score = 0;

    let detectedCount = 0;

    let resultsHTML = "";

    let suggestionsHTML = "";


    // Check all five components

    for (const component in components) {

        const data = components[component];

        // Check whether any keyword exists

        const isDetected = data.keywords.some(keyword =>
            lowerPrompt.includes(keyword.toLowerCase())
        );

        if (isDetected) {

            // Add 20 marks for each detected component

            score += 20;

            detectedCount++;

            resultsHTML += `
                <div class="component-item detected">

                    <span>
                        ${displayNames[component]}
                    </span>

                    <span class="status">
                        ✓ Detected
                    </span>

                </div>
            `;

        } else {

            // Display missing component

            resultsHTML += `
                <div class="component-item missing">

                    <span>
                        ${displayNames[component]}
                    </span>

                    <span class="status">
                        ✕ Missing
                    </span>

                </div>
            `;

            // Generate improvement suggestion

            suggestionsHTML += `
                <div class="suggestion-item">

                    <strong>
                        ${displayNames[component]}:
                    </strong>

                    ${data.suggestion}

                </div>
            `;

        }

    }


    // Display component results

    componentResults.innerHTML = resultsHTML;


    // =====================================
    // SCORE DISPLAY
    // =====================================

    scoreElement.textContent = score;


    // =====================================
    // PROMPT RATING
    // =====================================

    let rating = "";

    let description = "";

    if (score === 100) {

        rating = "Excellent! 🌟";

        description =
            "Your prompt contains all five essential components.";

    } else if (score === 80) {

        rating = "Very Good! 🎉";

        description =
            "Your prompt is strong. Just a little improvement is needed.";

    } else if (score === 60) {

        rating = "Good! 👍";

        description =
            "Your prompt is good, but some components are missing.";

    } else if (score === 40) {

        rating = "Average! 🙂";

        description =
            "Your prompt needs more details to get better results.";

    } else {

        rating = "Needs Improvement! 📚";

        description =
            "Add the missing components to improve your prompt.";

    }


    // Update rating

    ratingElement.textContent = rating;

    ratingDescription.textContent = description;


    // =====================================
    // ANIMATED PROGRESS BAR
    // =====================================

    // Reset progress before animation

    progressFill.style.width = "0%";

    progressText.textContent = "0%";

    // Start progress animation

    setTimeout(() => {

        progressFill.style.width = score + "%";

        progressText.textContent = score + "%";

    }, 100);


    // =====================================
    // DISPLAY SUGGESTIONS
    // =====================================

    if (detectedCount === 5) {

        suggestionsHTML = `
            <div class="success-message">

                🎉 Excellent work!

                Your prompt contains all five essential
                components. Keep practicing prompt engineering!

            </div>
        `;

    }

    suggestions.innerHTML = suggestionsHTML;

}


// =====================================
// LOAD SAMPLE PROMPT
// =====================================

function loadSamplePrompt() {

    promptInput.value =
        `Act as an expert computer science teacher.

        Explain artificial intelligence to college students.

        Context: I am an undergraduate student preparing
        an assignment about artificial intelligence.

        Constraints: Use simple language, provide practical
        examples, and keep the explanation within 500 words.

        Output Format: Organize the answer using headings,
        bullet points, and a short conclusion.`;

    errorMessage.textContent = "";

    // Automatically check the sample prompt

    checkPrompt();

}


// =====================================
// CLEAR FUNCTION
// =====================================

function clearAll() {

    // Clear input

    promptInput.value = "";

    // Reset score

    scoreElement.textContent = "0";

    // Reset rating

    ratingElement.textContent = "Not Analyzed";

    ratingDescription.textContent =
        "Check your prompt to see the results.";

    // Reset progress bar

    progressFill.style.width = "0%";

    progressText.textContent = "0%";

    // Reset results

    componentResults.innerHTML = `
        <div class="initial-message">

            Your analysis results will be
            displayed here after checking.

        </div>
    `;

    // Reset suggestions

    suggestions.innerHTML = `
        <p class="initial-message">
            Suggestions will appear here.
        </p>
    `;

    // Clear error message

    errorMessage.textContent = "";

}


// =====================================
// BUTTON EVENT LISTENERS
// =====================================

checkBtn.addEventListener("click", checkPrompt);

sampleBtn.addEventListener("click", loadSamplePrompt);

clearBtn.addEventListener("click", clearAll);


