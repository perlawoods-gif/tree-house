
const welcomeScreen = document.getElementById("welcome");
const intentionScreen = document.getElementById("intention");
const gardenScreen = document.getElementById("garden");
const readingScreen = document.getElementById("reading");


function showScreen(screen) {

    document.querySelectorAll(".screen").forEach(section => {
        section.classList.remove("active");
    });

    screen.classList.add("active");
}

// buttons

const enterGardenButton =
    document.getElementById("enterGarden");

const enterWithQuestionButton =
    document.getElementById("enterWithQuestion");

const activateOracleButton =
    document.getElementById("activateOracle");

const againButton =
    document.getElementById("again");

const returnGardenButton =
    document.getElementById("returnGarden");


// questions

let userQuestion = "";


enterGardenButton.addEventListener("click", () => {

    showScreen(intentionScreen);

});


enterWithQuestionButton.addEventListener("click", () => {

    const questionInput =
        document.getElementById("question");

    userQuestion =
        questionInput.value.trim();



    showScreen(gardenScreen);

});


// Divination Data


const elements = [

    {
        name: "Flower",
        symbol: "✿",
        meaning:
            "growth, becoming, beauty, and emergence"
    },

    {
        name: "Key",
        symbol: "⚿",
        meaning:
            "access, opportunity, discovery, and permission"
    },

    {
        name: "Stone",
        symbol: "●",
        meaning:
            "stability, endurance, grounding, and resistance"
    },

    {
        name: "Shell",
        symbol: "◒",
        meaning:
            "protection, memory, listening, and intuition"
    },

    {
        name: "Thread",
        symbol: "〰",
        meaning:
            "connection, attachment, continuity, and relationship"
    },

    {
        name: "Mirror",
        symbol: "◯",
        meaning:
            "reflection, identity, truth, and self-recognition"
    }

];


const symbols = [

    {
        name: "Spiral",
        symbol: "🌀",
        meaning:
            "return, cycles, transformation"
    },

    {
        name: "Eye",
        symbol: "◉",
        meaning:
            "awareness, perception, seeing clearly"
    },

    {
        name: "Star",
        symbol: "✦",
        meaning:
            "possibility, direction, hope"
    },

    {
        name: "Circle",
        symbol: "○",
        meaning:
            "wholeness, completion, continuation"
    },

    {
        name: "Doorway",
        symbol: "▯",
        meaning:
            "transition, choice, entering something unknown"
    },

    {
        name: "Flame",
        symbol: "△",
        meaning:
            "desire, energy, destruction, renewal"
    }

];


const conditions = [

    {
        name: "Emerging",

        meaning:
            "Something is beginning to reveal itself."
    },

    {
        name: "Returning",

        meaning:
            "Something familiar is coming back into your awareness."
    },

    {
        name: "Breaking",

        meaning:
            "An old structure may be reaching its limit."
    },

    {
        name: "Growing",

        meaning:
            "What you are nurturing requires patience."
    },

    {
        name: "Hiding",

        meaning:
            "Something may not be ready to reveal itself yet."
    },

    {
        name: "Transforming",

        meaning:
            "The situation is changing, even if the change is difficult to see."
    }

];


// Guidance


const guidance = [

    "Something is already changing beneath the surface. Do not mistake stillness for stagnation.",

    "You may be searching for an answer when what you really need is permission to trust what you already know.",

    "Not everything that disappears is lost. Some things leave so that something else can become visible.",

    "There is a door in front of you, but the question is not whether it will open. The question is whether you are ready to enter.",

    "What you are holding onto may have already finished teaching you what it came to teach.",

    "Move slowly. Something delicate is forming beneath the surface of your attention.",

    "You do not need to know the entire path. You only need to recognize the next opening.",

    "The answer may arrive differently than you imagined. Leave room for the unfamiliar.",

    "Something from the past is asking to be understood rather than repeated.",

    "Your uncertainty is not necessarily a warning. It may simply mean that you are standing somewhere new."

];


// Randomizer


function randomItem(array) {

    const randomIndex =
        Math.floor(Math.random() * array.length);

    return array[randomIndex];

}


function createReading() {


    const element =
        randomItem(elements);

    const symbol =
        randomItem(symbols);

    const condition =
        randomItem(conditions);

    const message =
        randomItem(guidance);


    return {

        element,
        symbol,
        condition,
        message

    };

}


// Reading Display


function revealReading() {


    const reading =
        createReading();



    const readingSymbol =
        document.getElementById("readingSymbol");

    const elementResult =
        document.getElementById("elementResult");

    const symbolResult =
        document.getElementById("symbolResult");

    const conditionResult =
        document.getElementById("conditionResult");

    const guidanceText =
        document.getElementById("guidanceText");


    readingSymbol.textContent =
        reading.symbol.symbol;

    elementResult.textContent =
        reading.element.name;

    symbolResult.textContent =
        reading.symbol.name;

    conditionResult.textContent =
        reading.condition.name;

    guidanceText.textContent =
        reading.message;


    showScreen(readingScreen);

}


activateOracleButton.addEventListener(
    "click",
    () => {


        const reflectionSymbol =
            document.getElementById("reflectionSymbol");

        reflectionSymbol.textContent = "✦";


        setTimeout(() => {

            revealReading();

        }, 1200);

    }
);

// Ask again Button


againButton.addEventListener(
    "click",
    () => {

        revealReading();

    }
);


// Return button


returnGardenButton.addEventListener(
    "click",
    () => {

        showScreen(gardenScreen);

    }
);