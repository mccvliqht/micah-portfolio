// ==========================================
// 1. SLIDER CAROUSEL LOGIC
// ==========================================
const allSliders = document.querySelectorAll('.slider-container');

allSliders.forEach((container) => {
    const train = container.querySelector('.slider-train');
    const prevBtn = container.querySelector('.prev-btn');
    const nextBtn = container.querySelector('.next-btn');

    // Helper function to get dynamic step size
    const getStepSize = () => {
        const item = train.querySelector('li');
        if (!item) return 0;
        
        const computedStyle = window.getComputedStyle(train);
        const gap = parseFloat(computedStyle.gap) || 32;
        
        return item.offsetWidth + gap;
    };

    let direction = 0; // Initialize as neutral

    nextBtn.addEventListener('click', () => {
        const stepSize = getStepSize();
        direction = -1; 
        train.style.transition = 'transform 0.4s ease-in-out';
        train.style.transform = `translateX(${-stepSize}px)`;
    });

    prevBtn.addEventListener('click', () => {
        const stepSize = getStepSize();
        direction = 1; 
        const lastItem = train.lastElementChild;
        train.prepend(lastItem); 
        
        train.style.transition = 'none';
        train.style.transform = `translateX(${-stepSize}px)`;
        
        setTimeout(() => {
            train.style.transition = 'transform 0.4s ease-in-out';
            train.style.transform = 'translateX(0)';
        }, 1);
    });

    train.addEventListener('transitionend', (e) => {
        // Prevent hover/scale transitionend events on inner <li> or <img> elements from triggering slide rotation
        if (e.target !== train) return;

        if (direction === -1) {
            const firstItem = train.firstElementChild;
            train.appendChild(firstItem); 
            
            train.style.transition = 'none';
            train.style.transform = 'translateX(0)'; 
        }

        // RESET direction flag so clicking/hovering icons won't trigger auto-shifts
        direction = 0; 
    });
});


// ==========================================
// 2. CHAT MODAL DATA
// ==========================================
const chatData = {
    intro: {
        initial: [
            'helloo! im micah, an IT graduate<img src="assets/emoji/happy.png" class="pixel-png-icon" alt="excited emoji">',
            "i started building this portfolio back in 2025 during my third year of college ",
            "but i got super busy with my capstone project so i'm only finishing it up now",
            "i was really inspired by kiiikiii's creative website!",
            "mine is totally different but it inspired me to skip the overly modern designs and heavy animations",
            "i love that early 2000s, simple yet super cute aesthetic",
            "i built this using vanilla html, css, and javascript "
        ],
        options: [
            { 
                label: "did u use ai?", 
                reply: [
                    "yes, i used it as an assistant for troubleshooting and debugging!",
                    "i think AI is great as a helpful assistant as long as you don't rely on it for everything.",
                    "you still need to understand how your system works and bring your own creativity to it!"
                ],
                nextOptions: [
                    { 
                        label: 'awesome, thanks! <img src="assets/emoji/star.png" class="pixel-png-icon" alt="sparkles">', 
                        reply: [
                            "thank you so much for visiting my website, i really appreciate you stopping by!"
                        ] 
                    }
                ]
            },
            { 
                label: 'awesome, thanks! <img src="assets/emoji/star.png" class="pixel-png-icon" alt="sparkles">', 
                reply: [
                    "thank you so much for visiting my website, i really appreciate you stopping by!"
                ] 
            }
        ]
    },
            
    updates: {
        initial: [
            'latest site update: july 24, 2026!',
            'this is also the official first launch of my portfolio!',
            'if you want to stay in touch or talk about a project, feel free to message me through any of my contacts below.'
        ],
        options: [
            { 
                label: "are u open for work?", 
                reply: [
                    "umm yes! to be honest, i am currently looking for a job <img src='assets/emoji/cry.png' class='pixel-png-icon' alt='crying'>",
                    "so if you know any open roles or referrals, please let me know! i'd really appreciate it!"
                ],
                nextOptions: [
                    {
                        label: 'got it! <img src="assets/emoji/laughing.png" class="pixel-png-icon" alt="laughing">',
                        reply: [
                            "thank you so much!"
                        ]
                    }
                ]
            },
            { 
                label: 'got it!',
                reply: [
                    'thank you so much!'
                ] 
            }
        ]
    },

    hobbies: {
        initial: [
            "this chat is going to be super long if i talk about all my hobbies<img src='assets/emoji/laughing.png' class='pixel-png-icon' alt='laughing'>",
            "i really love trying different things! i enjoy sketching semi-realism art and painting",
            "lately ive been super hooked on pixel art",
            "i also love playing games! i play shooting games like valorant and call of duty",
            "plus rpg games like genshin and star rail, along with cozy and rhythm games!",
            "and when i want to chill, i watch kdramas, movies, anime, and documentaries."
        ],
        options: [
            { 
                label: "are u into music?", 
                reply: [
                    "i mean i'd love to be, but i'm so bad at singing and dancing <img src='assets/emoji/cry.png' class='pixel-png-icon' alt='crying'>",
                     "plus i don't play any instruments",
                     "but i do enjoy listening to music!",
                     "i mostly listen to k-pop, indie, r&b, and pop-rock!",
                     "my favorite artist is Malcolm Todd"
                ],
                nextOptions: [
                    {
                        label: "interesting!",
                        reply: [
                            "i know, right?"
                        ]
                    }
                ]
            },
            { 
                label: "interesting!", 
                reply: [
                    "i know, right?"
                ] 
            }
        ]
    },

    goals: {
        initial: [
            "my career goal in the future is to work in a company where i can really grow",
            "i want to be in a place where i can put my skills and creativity into work",
            "specifically, i want to become a game developer or an app developer",
            "building things and bringing ideas to life is something i truly enjoy <img src='assets/emoji/teddy-bear.png' class='pixel-png-icon' alt='bear'>"
        ],
        options: [
            { label: "let's collaborate! <img src='assets/emoji/collaboration.png' class='pixel-png-icon' alt='handshake'>", reply: "i would love to! feel free to reach out via Email or LinkedIn!" },
            { label: "good luck! <img src='assets/emoji/star.png' class='pixel-png-icon' alt='star'>", reply: "thank you so much! hope you enjoy browsing the rest of my portfolio<img src='assets/emoji/happy.png' class='pixel-png-icon' alt='happy'>" }
        ] 
    },

    focus: {
        initial: [
            "right now, im focused on learning more about networking and technical support",
            "these roles are super in demand right now",
            "i really want to build a solid foundation here first! <img src='assets/emoji/on-fire.png' class='pixel-png-icon' alt='motivated'>",
        ],
        options: [
            { 
                label: "where do u study?", 
                reply: [
                    "i mostly study through online courses like cisco, freecodecamp, and youtube crash courses",
                    "but i'm also actively looking for tesda slots for courses related in those topics"
                ]},

        ] 
    },

    resume: {
        initial: [
            "if you want to learn more about my background, feel free to download my resume!",
            "it's safe, don't worryy<img src='assets/emoji/in-love.png' class='pixel-png-icon' alt='assured'>",
            '<a href="assets/Anaya-Micah-CV.pdf" download="Anaya-Micah-CV.pdf" class="download-link"><img src="assets/emoji/file.png" class="download-icon" alt="pdf icon"> Anaya-Micah-CV.pdf</a>'
        ],
        options: [
            {
                label: "that's awesome, thank you! <img src='assets/emoji/star.png' class='pixel-png-icon' alt='sparkles'>",
                reply: [
                    "thanks to you too!"
                ]
            }
        ]
    },
    
};


// ==========================================
// 3. CHAT ENGINE FUNCTIONS
// ==========================================
const modalOverlay = document.getElementById('chat-modal');
const chatStream = document.getElementById('chat-stream');
const quickRepliesContainer = document.getElementById('quick-replies');
const closeDots = document.querySelectorAll('.close-btn');
const modalButtons = document.querySelectorAll('.pop-up-modal');
const modalTitle = document.getElementById('modal-title');
const statusText = document.getElementById('status-text');

let activeTimeouts = [];

function playChatStream(categoryKey, title) {
    chatStream.innerHTML = '';
    quickRepliesContainer.innerHTML = '';
    activeTimeouts.forEach(t => clearTimeout(t));
    activeTimeouts = [];
    statusText.textContent = "● online";

    const data = chatData[categoryKey] || chatData.intro;
    modalTitle.textContent = `micah anaya • ${title.toLowerCase()}`;
    modalOverlay.classList.add('active');

    // Initial messages sequence
    data.initial.forEach((text, index) => {
        const timeout = setTimeout(() => {
            appendBubble(text, 'micah');
            
            // Show reply chips after the last initial message renders
            if (index === data.initial.length - 1) {
                renderQuickReplies(data.options);
            }
        }, index * 2800);

        activeTimeouts.push(timeout);
    });
}

function renderQuickReplies(options) {
    quickRepliesContainer.innerHTML = '';
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.classList.add('reply-chip');
        
        // Use innerHTML so the <i> tag renders as a real icon
        btn.innerHTML = opt.label; 
        
        btn.addEventListener('click', () => handleOptionClick(opt));
        quickRepliesContainer.appendChild(btn);
    });
}

// Handle chip selection
function handleOptionClick(selectedOption) {
    // Hide all chips after user chooses one
    quickRepliesContainer.innerHTML = '';

    // Render User message
    appendBubble(selectedOption.label, 'user');
    statusText.textContent = "typing...";

    const replies = Array.isArray(selectedOption.reply) 
        ? selectedOption.reply 
        : [selectedOption.reply];

    // Stagger replies smoothly
    replies.forEach((msgText, index) => {
        const replyTimeout = setTimeout(() => {
            appendBubble(msgText, 'micah');

            // When the last message is sent
            if (index === replies.length - 1) {
                statusText.textContent = "● online";
                
                // If there are follow-up options, display them now!
                if (selectedOption.nextOptions) {
                    renderQuickReplies(selectedOption.nextOptions);
                }
            }
        }, 1000 + (index * 2500));

        activeTimeouts.push(replyTimeout);
    });
}

// Append bubble using innerHTML to render HTML tags/icons
function appendBubble(text, sender) {
    const bubble = document.createElement('div');
    bubble.classList.add('chat-bubble');
    if (sender === 'user') bubble.classList.add('user-bubble');
    
    bubble.innerHTML = text; 
    chatStream.appendChild(bubble);
    chatStream.scrollTop = chatStream.scrollHeight;

    // Play retro pop sound on every new bubble
    chatPopSound.currentTime = 0; // Rewind to start if triggered quickly
    chatPopSound.play().catch(() => {
        // Prevents browser autoplay restrictions from throwing errors on initial load
    });
}

// Open/Close listeners
modalButtons.forEach(button => {
    button.addEventListener('click', () => {
        const key = button.getAttribute('data-modal');
        const title = button.textContent;
        playChatStream(key, title);
    });
});

function closeModal() {
    modalOverlay.classList.remove('active');
    activeTimeouts.forEach(t => clearTimeout(t));
    activeTimeouts = [];
}

closeDots.forEach(dot => dot.addEventListener('click', closeModal));
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

// Sound effect for chat bubbles
const chatPopSound = new Audio('assets/sounds/pop.mp3'); 
// Optional: reduce volume so it's not too loud
chatPopSound.volume = 0.3;