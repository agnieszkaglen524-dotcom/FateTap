// Create animated stars
function createStars() {
    const starsContainer = document.getElementById('stars');
    const numberOfStars = 1000;
    
    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random size between 1-3px
        const size = Math.random() * 2 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        
        // Random position
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        
        // Random animation duration and delay
        star.style.animationDuration = (Math.random() * 10 + 15) + 's, ' + (Math.random() * 2 + 2) + 's';
        star.style.animationDelay = Math.random() * 5 + 's, ' + Math.random() * 3 + 's';
        
        starsContainer.appendChild(star);
    }
}

// Initialize stars when page loads
window.addEventListener('load', createStars);

// Store the current reading type
let currentReading = '';

// Insights database - varied and unpredictable
const insights = {
    life: [
        "A unexpected encounter will shift your perspective in ways you haven't imagined.",
        "The path you've been avoiding holds the key to your next breakthrough.",
        "Something you considered a setback is actually redirecting you toward alignment.",
        "A long-forgotten dream is ready to resurface with new relevance.",
        "The universe is asking you to release control and trust the unfolding.",
        "A small act of courage will create ripples far beyond what you can see.",
        "What feels like an ending is actually a powerful new beginning in disguise.",
        "Your intuition is sharper than usual - pay attention to subtle signs.",
        "A pattern you've been repeating is ready to be broken.",
        "The answer you seek will come from an unexpected source.",
        "Embrace the uncertainty - it's where your magic lives.",
        "Someone from your past holds a message for your future.",
        "Your energy is shifting - others will notice before you do.",
        "A creative impulse deserves your full attention right now.",
        "The timing isn't wrong, your expectations need adjusting."
    ],
    work: [
        "A collaboration you haven't considered could accelerate your progress significantly.",
        "Your unique approach is your advantage - stop trying to fit the mold.",
        "An opportunity disguised as extra work will open unexpected doors.",
        "The skill you undervalue is exactly what others need most.",
        "A bold move will be met with more support than resistance.",
        "Patience with a current project will yield surprising rewards.",
        "Your next breakthrough comes from combining two unrelated interests.",
        "Someone is noticing your efforts more than you realize.",
        "A risk you've been calculating is actually safer than staying put.",
        "The conventional path isn't meant for you right now.",
        "A mentor or guide will appear when you stop searching so hard.",
        "Your work-life balance needs recalibration before burnout hits.",
        "An idea you dismissed too quickly deserves a second look.",
        "The obstacle in your way is teaching you something essential.",
        "Your value isn't measured by how busy you appear to be."
    ],
    relationships: [
        "A honest conversation you've been postponing will bring relief, not conflict.",
        "Someone needs your presence more than your advice right now.",
        "A boundary you set will strengthen rather than damage a connection.",
        "The relationship that feels effortless is the one to nurture.",
        "An old friendship is ready to be rekindled with new depth.",
        "Your vulnerability will inspire others to open up in return.",
        "Someone's actions speak louder than their words - trust what you observe.",
        "A misunderstanding can be cleared up with one simple question.",
        "The love you give yourself sets the standard for how others treat you.",
        "A connection that feels one-sided needs honest evaluation.",
        "Your social energy needs replenishing - solitude is not selfish.",
        "Someone is waiting for you to make the first move.",
        "A relationship from your past taught you exactly what you needed to learn.",
        "The person who challenges you most is also helping you grow.",
        "Your circle is meant to be small and meaningful, not large and draining."
    ]
};

const avoidList = [
    "blue shirts on Tuesdays",
    "checking your ex's social media",
    "eating cereal for dinner again",
    "starting a new Netflix series at midnight",
    "arguing with strangers on the internet",
    "reading the comments section",
    "sending risky texts after 11pm",
    "making big decisions when hungry",
    "doom scrolling before bed",
    "people who say 'actually' too much",
    "songs that get stuck in your head",
    "opening the fridge repeatedly",
    "buying plants you can't keep alive",
    "wearing socks with sandals",
    "talking to people before coffee",
    "the number 7 today",
    "pigeons (they're plotting something)",
    "left turns",
    "the color yellow",
    "anyone named Kevin",
    "round objects",
    "making eye contact with cats",
    "stairs (take the elevator)",
    "your horoscope (ironic, right?)",
    "mirrors after dark"
];

const tryList = [
    "learning Gen Alpha slang",
    "talking to your plants",
    "dancing like nobody's watching (because they're not)",
    "wearing mismatched socks on purpose",
    "learning a TikTok dance",
    "pretending you're in a music video",
    "having breakfast for dinner",
    "taking a selfie with a pet",
    "singing in the shower louder",
    "buying yourself flowers",
    "walking backwards for 5 minutes",
    "speaking in a British accent all day",
    "naming your houseplants",
    "winking at yourself in the mirror",
    "eating dessert first",
    "wearing sunglasses indoors",
    "making up a secret handshake",
    "narrating your life like a documentary",
    "high-fiving strangers",
    "writing a letter to your future self",
    "learning to juggle (or at least try)",
    "doing the Macarena in public",
    "complimenting someone's eyebrows",
    "pretending you're a spy",
    "moonwalking to the bathroom"
];

// Funny prediction GIFs - using i.giphy.com for better reliability
const predictionGifs = [
    "https://i.giphy.com/3o7btPCcdNniyf0ArS.gif",
    "https://i.giphy.com/5VKbvrjxpVJCM.gif",
    "https://i.giphy.com/l0MYt5jPR6QX5pnqM.gif",
    "https://i.giphy.com/26xBI73gWquCBBCDe.gif",
    "https://i.giphy.com/3o6Zt481isNVuQI1l6.gif",
    "https://i.giphy.com/l3q2K5jinAlChoCLS.gif",
    "https://i.giphy.com/3oriO0OEd9QIDdllqo.gif",
    "https://i.giphy.com/xT0xeJpnrWC4XWblEk.gif",
    "https://i.giphy.com/l0HlNQ03J5JxX6lva.gif",
    "https://i.giphy.com/26ufdipQqU2lhNA4g.gif",
    "https://i.giphy.com/3o7TKTDn976rzVgky4.gif",
    "https://i.giphy.com/26ufoLxIjQdmfPqJW.gif",
    "https://i.giphy.com/3o7TKSjRrfIPjeiVyM.gif",
    "https://i.giphy.com/l0HlRnAWXxn0MhKLK.gif",
    "https://i.giphy.com/3o7TKtnuHOHHUjR38Y.gif",
    "https://i.giphy.com/xT0xeMA62E1XIlup68.gif",
    "https://i.giphy.com/l0HlvtIPzPdt2usKs.gif",
    "https://i.giphy.com/3o6ZtpxSZbQRRnwCKQ.gif",
    "https://i.giphy.com/l0MYC0LajbaPoEADu.gif",
    "https://i.giphy.com/3o7TKMt1VVNkHV2PaE.gif",
    "https://i.giphy.com/l0HlHFRbmaZtBRhXG.gif",
    "https://i.giphy.com/3o6Zt6ML6BklcajjsA.gif",
    "https://i.giphy.com/26xBwdIuRJiAIqHwA.gif",
    "https://i.giphy.com/l0HlQ7LRalQqdWfao.gif",
    "https://i.giphy.com/3o6ZsYq8L7C8BbwsiY.gif",
    "https://i.giphy.com/l0Iy69RBwtdmvwkIo.gif",
    "https://i.giphy.com/3o6ZtaO9BZHcOjmErm.gif",
    "https://i.giphy.com/l0MYEqEzwMWFCg8rm.gif",
    "https://i.giphy.com/l0ExhcMymdL6TrZ84.gif",
    "https://i.giphy.com/3o6Zt0hNCfak3QCqsw.gif",
    "https://i.giphy.com/l0HlBO7eyXzSZkJri.gif",
    "https://i.giphy.com/3o7TKSjRrfIPjeiVyM.gif",
    "https://i.giphy.com/l0MYt5jPR6QX5pnqM.gif",
    "https://i.giphy.com/26xBI73gWquCBBCDe.gif",
    "https://i.giphy.com/3o6Zt481isNVuQI1l6.gif",
    "https://i.giphy.com/l3q2K5jinAlChoCLS.gif",
    "https://i.giphy.com/3oriO0OEd9QIDdllqo.gif",
    "https://i.giphy.com/xT0xeJpnrWC4XWblEk.gif",
    "https://i.giphy.com/l0HlNQ03J5JxX6lva.gif",
    "https://i.giphy.com/26ufdipQqU2lhNA4g.gif",
    "https://i.giphy.com/3o7TKTDn976rzVgky4.gif",
    "https://i.giphy.com/26ufoLxIjQdmfPqJW.gif",
    "https://i.giphy.com/l0HlRnAWXxn0MhKLK.gif",
    "https://i.giphy.com/3o7TKtnuHOHHUjR38Y.gif",
    "https://i.giphy.com/5VKbvrjxpVJCM.gif",
    "https://i.giphy.com/xT0xeMA62E1XIlup68.gif",
    "https://i.giphy.com/l0HlvtIPzPdt2usKs.gif",
    "https://i.giphy.com/3o6ZtpxSZbQRRnwCKQ.gif",
    "https://i.giphy.com/l0MYC0LajbaPoEADu.gif",
    "https://i.giphy.com/3o7TKMt1VVNkHV2PaE.gif"
];

// Function to get random item from array
function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Function to get random number between min and max
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Select reading type
function selectReading(type) {
    currentReading = type;
    document.getElementById('reading-type').textContent = type.charAt(0).toUpperCase() + type.slice(1) + ' Reading';
    
    // Switch screens
    document.getElementById('selection-screen').classList.remove('active');
    document.getElementById('card-screen').classList.add('active');
}

// Reveal card and show results
function revealCard(cardIndex) {
    // Trigger magic flash animation
    const flash = document.getElementById('magic-flash');
    flash.classList.add('active');
    
    // Remove animation class after it completes
    setTimeout(() => {
        flash.classList.remove('active');
    }, 1500);
    
    // Wait a bit for the flash, then show results
    setTimeout(() => {
        // Generate random insights
        document.getElementById('life-insight').textContent = getRandomItem(insights.life);
        document.getElementById('work-insight').textContent = getRandomItem(insights.work);
        document.getElementById('relationship-insight').textContent = getRandomItem(insights.relationships);
        
        // Generate extras
        document.getElementById('lucky-number').textContent = getRandomNumber(1, 20);
        document.getElementById('avoid').textContent = getRandomItem(avoidList);
        document.getElementById('try').textContent = getRandomItem(tryList);
        
        // Set random prediction GIF
        document.getElementById('prediction-gif').src = getRandomItem(predictionGifs);
        
        // Switch to result screen
        document.getElementById('card-screen').classList.remove('active');
        document.getElementById('result-screen').classList.add('active');
    }, 800);
}

// Restart and go back to selection
function restart() {
    document.getElementById('result-screen').classList.remove('active');
    document.getElementById('selection-screen').classList.add('active');
    currentReading = '';
}
