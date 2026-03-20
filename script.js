// Requirement: Use const/let, not var
const emojiCodes = [
    128512, 128514, 128526, 128545, 
    129313, 128125, 128123, 129409, 
    128054, 127829, 128640, 127752
];

const emojiGrid = document.querySelector('#emoji-grid');

// Requirement: Loop over the array to add emojis dynamically
emojiCodes.forEach((code) => {
    // Create the elements
    const card = document.createElement('div');
    card.classList.add('emoji-card');

    // Requirement: Display emoji using decimal reference &#code;
    card.innerHTML = `
        <span class="emoji-pic">&#${code};</span>
        <br>
        <code>${code}</code>
    `;

    // Add to the section
    emojiGrid.appendChild(card);
});