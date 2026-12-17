// Add JavaScript code for your web site here and call it from index.html.

// ==========================
// Toggle Light Mode Button
// ==========================

// TODO: Query for button with an id "theme-button"
let themeButton = document.getElementById("theme-button");

// TODO: Complete the toggleDarkMode function
const toggleLightMode = () => {
    // Write your code to manipulate the DOM here
    document.body.classList.toggle("light-mode");
}

// TODO: Register a 'click' event listener for the theme button
// Set toggleDarkMode as the callback function.
themeButton.addEventListener("click", toggleLightMode);


// ==========================
// Petition Form: Validation and Signature Submission
// ==========================

const signNowButton = document.getElementById('sign-now-button');

// Add your query for the sign now button here
const addSignature = (person) => {
    // Create new paragraph element
    const newSignature = document.createElement("p");

    // Add the information into the paragraph
    newSignature.textContent = "🖊 " + person.name + " from " + person.hometown + " supports this.";

    // Find the signatures section
    const signatures = document.querySelector(".signatures");

    // Add the new signature to the page
    signatures.appendChild(newSignature)
    
    // Counter logic
    const oldCounter = document.getElementById("counter");
    oldCounter.remove()

    count++;

    const newCounter= document.createElement("p");
    newCounter.id = "counter";
    newCounter.textContent = "🖊 " + count + " have signed this petition and support this cause.";

    // Add counter after signatures
    signatures.appendChild(newCounter);
};

let count = 3;

// TODO: Remove the click event listener that calls addSignature()
// TODO: Complete validation form

const validateForm = () => {
    let containsErrors = false;

    let petitionInputs = document.getElementById("sign-petition").elements;

    let person = {
        name: petitionInputs[0].value,   //accesses and saves value of first input
        hometown: petitionInputs[1].value,
        email: petitionInputs[2].value
    }

    // TODO: Loop through all inputs
    for (let i = 0; i < petitionInputs.length; i++) {

        // TODO: Validate the value of each input 
        if (petitionInputs[i].value.length < 2) {
            containsErrors = true;
            petitionInputs[i].classList.add('error');
        } 
        else {
            petitionInputs[i].classList.remove('error');
        }
    }

    // Stretch Goal: Validate email
    const email = document.getElementById('email');

    // Check if the value in email input includes ".com" or ".org"
    if (!person.email.includes('.com') && !person.email.includes('.org')) {
        containsErrors = true;
        email.classList.add('error');
    } else {
        email.classList.remove('error');
    }

    // TODO: Call addSignature() and clear fields if no errors
    if (!containsErrors){
        addSignature(person);
        toggleModal(person);

        for (let i = 0; i < petitionInputs.length; i++) {
            petitionInputs[i].value = "";
        }
    }
}

// New event listener
signNowButton.addEventListener('click', validateForm);


// ==========================
// Animation Function
// ==========================

let animation = {
    revealDistance: 150,
    initialOpacity: 0,
    transitionDelay: 0,
    transitionDuration: '2s',
    transitionProperty: 'all',
    transitionTimingFunction: 'ease',
}

// Select every element with the class 'revealable'
let revealableContainers = document.querySelectorAll('.revealable');

// Reveal function
const reveal = () => {
    for (let i = 0; i < revealableContainers.length; i++) {
        // Save height of the window 
        let windowHeight = window.innerHeight;
        // Find the top of the revealable container
        let topOfRevealableContainer = revealableContainers[i].getBoundingClientRect().top;

        if (topOfRevealableContainer < windowHeight - animation.revealDistance) {
            revealableContainers[i].classList.add('active');
        } else {
            revealableContainers[i].classList.remove('active');
        }
    }
}

// Event listener
window.addEventListener('scroll', reveal);


// ==========================
// Reduce Motion Function
// ==========================

let reduceMotionEnabled = false;
let imageInterval;

const reduceMotionButton = document.getElementById("reduce-motion-button");

const reduceMotion = () => {

    // Enable reduced motion
    reduceMotionEnabled = true;

    // Update animation settings
    animation.revealDistance = 50;
    animation.transitionDuration = "0s";
    animation.transitionTimingFunction = "none";

    // Loop through all revealable elements
    for (let i = 0; i < revealableContainers.length; i++) {

        revealableContainers[i].style.transitionDuration = animation.transitionDuration;
        revealableContainers[i].style.transitionTimingFunction = animation.transitionTimingFunction;
    }

    if (imageInterval) {
        clearInterval(imageInterval);
    }
};

// Event listener
reduceMotionButton.addEventListener("click", reduceMotion);

// ==========================
// Toggle Modal Function
// ==========================

const toggleModal = (person) => {
    const modal = document.getElementById("thanks-modal");
    const modalContent = document.getElementById("thanks-modal-content");

    modalContent.textContent = `Thank you, ${person.name}, for supporting our petition and representing ${person.hometown}!`;

    modal.style.display = "flex";

    if (!reduceMotionEnabled) {
        imageInterval = setInterval(spinImage, 50);
    }

    // Stop spinning after 3 seconds
    setTimeout(() => {
        clearInterval(imageInterval);
        modalImage.style.transform = "rotate(0deg)";
        rotation = 0;
    }, 3000);

    // Close modal after 8 seconds total
    setTimeout(() => {
        modal.style.display = "none";
    }, 10000);
};

// Image Animation
let rotation = 0;

const modalImage = document.getElementById("modal-img");

const spinImage = () => {
    rotation += 10;  //rotate 10 degrees each time
    if (rotation >= 360) {
        rotation = 0;
    }
    modalImage.style.transform = `rotate(${rotation}deg)`;
}

// Close Modal Button
const closeButton = document.getElementById("close-modal");

const closeModal = () => {
    const modal = document.getElementById("thanks-modal");

    modal.style.display = "none";
}

closeButton.addEventListener("click", closeModal);