// my logic

// thinking..........


// // let min = 0;
// // let max = 100;
// // let randomNumber = Math.random() * (max - min) + min;
// // console.log(randomNumber)


// // function final_name(Adjectives,Shop_Name,Another_Word) {
// //     console.log('your final name is ')
// //     return Adjectives+Shop_Name+Another_Word
// // }

// // one = final_name("krih", "assadkjnbjf" ,"ashjlasj"); 

// // console.log("your final name is ", one)


// thinking_end


// // Function to generate a random number between 1 and 3
// function getRandomNumber() {
//     return Math.floor(Math.random() * 3) + 1;
// }

// // Function to get a random adjective
// function getAdjective(number) {
//     if (number === 1) {
//         return "Crazy";
//     } else if (number === 2) {
//         return "Amazing";
//     } else {
//         return "Fire";
//     }
// }

// // Function to get a random shop name
// function getShopName(number) {
//     if (number === 1) {
//         return "Engine";
//     } else if (number === 2) {
//         return "Foods";
//     } else {
//         return "Garments";
//     }
// }

// // Function to get another random word
// function getAnotherWord(number) {
//     if (number === 1) {
//         return "Bros";
//     } else if (number === 2) {
//         return "Limited";
//     } else {
//         return "Hub";
//     }
// }

// // Main function to generate and display the name
// function generateAndDisplayName() {
//     // Get a random number for each part of the name
//     const randomAdjectiveNum = getRandomNumber();
//     const randomShopNameNum = getRandomNumber();
//     const randomAnotherWordNum = getRandomNumber();

//     // Get the words using the random numbers
//     const adjective = getAdjective(randomAdjectiveNum);
//     const shopName = getShopName(randomShopNameNum);
//     const anotherWord = getAnotherWord(randomAnotherWordNum);

//     // Combine the words to form the business name
//     const businessName = adjective + " " + shopName + " " + anotherWord;

//     // Display the generated name on the webpage
//     document.getElementById("nameDisplay").textContent = businessName;
// }

// Wait for the page to fully load before running the script
document.addEventListener("DOMContentLoaded", () => {
    // Get references to the HTML elements
    const nameDisplay = document.getElementById("nameDisplay");
    const generateBtn = document.getElementById("generateBtn");

    // --- LOGIC WITHOUT ARRAYS ---

    // Function to get a random adjective using a switch statement
    function getAdjective() {
        const rand = Math.floor(Math.random() * 9) + 1; // Random number between 1 and 9
        switch (rand) {
            case 1: return "Digital";
            case 2: return "Quantum";
            case 3: return "Synergy";
            case 4: return "NextGen";
            case 5: return "Zenith";
            case 6: return "Apex";
            case 7: return "Fusion";
            case 8: return "Stellar";
            case 9: return "Nova";
            default: return "Creative";
        }
    }

    // Function to get a random shop name using a switch statement
    function getShopName() {
        const rand = Math.floor(Math.random() * 8) + 1; // Random number between 1 and 8
        switch (rand) {
            case 1: return "Solutions";
            case 2: return "Dynamics";
            case 3: return "Innovations";
            case 4: return "Ventures";
            case 5: return "Labs";
            case 6: return "Systems";
            case 7: return "Core";
            case 8: return "Works";
            default: return "Designs";
        }
    }

    // Function to get a random suffix using a switch statement
    function getSuffix() {
        const rand = Math.floor(Math.random() * 7) + 1; // Random number between 1 and 7
        switch (rand) {
            case 1: return "Group";
            case 2: return "Unlimited";
            case 3: return "Technologies";
            case 4: return "Co.";
            case 5: return "Collective";
            case 6: return "Hub";
            case 7: return "Enterprises";
            default: return "Inc.";
        }
    }

    // Main function to generate and display the name
    function generateAndDisplayName() {
        // Get one random word from each category
        const randomAdjective = getAdjective();
        const randomShopName = getShopName();
        const randomSuffix = getSuffix();

        // Combine the words to form the business name
        const businessName = `${randomAdjective} ${randomShopName} ${randomSuffix}`;

        // Add the animation class to trigger the text reveal effect
        nameDisplay.classList.add("reveal-text");

        // Display the generated name on the webpage
        nameDisplay.textContent = businessName;

        // Remove the animation class after it finishes so it can be re-triggered
        setTimeout(() => {
            nameDisplay.classList.remove("reveal-text");
        }, 500); // The animation duration is 0.5s (500ms)
    }

    // Add a click event listener to the button
    generateBtn.addEventListener("click", generateAndDisplayName);
});
