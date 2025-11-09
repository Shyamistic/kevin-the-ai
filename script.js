// Wait for the document to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
    
    // Get all the DOM elements we need
    const submitButton = document.getElementById("submit-button");
    const userInput = document.getElementById("user-input");
    const chatLog = document.getElementById("chat-log");
    const terminalLog = document.getElementById("terminal-log");
    const browserFrame = document.getElementById("browser-frame");

    // Clear the terminal on load
    terminalLog.innerHTML = '<p class="terminal-line">$ Kevin is ready. Waiting for a task...<p>';

    // Listen for the "Go" button click
    submitButton.addEventListener("click", runKevin);
    userInput.addEventListener("keyup", (e) => {
        if (e.key === "Enter") {
            runKevin();
        }
    });

    // THIS IS THE NEW runKevin FUNCTION WITH THE LOADER
    function runKevin() {
        const task = userInput.value;
        if (task.trim() === "") return; // Don't run on empty

        // 1. Add user's message to chat
        addChatMessage(task, "user");
        userInput.value = ""; // Clear the input
        terminalLog.innerHTML = ""; // Clear terminal

        // 2. Show the "Fake Genius" Loader
        const loaderOverlay = document.getElementById("loader-overlay");
        const loaderText = document.getElementById("loader-text");
        const loaderBar = document.getElementById("loader-bar");
        loaderOverlay.style.display = "flex";

        // 3. Fake Loading Text Sequence
        const loadingMessages = [
            { text: "Consulting Stack Overflow...", width: "10%" },
            { text: "Ignoring best practices...", width: "30%" },
            { text: "Bypassing security protocols...", width: "50%" },
            { text: "Optimizing... (deleting node_modules)", width: "70%" },
            { text: "Pushing directly to main...", width: "90%" },
            { text: "Done. (Probably)", width: "100%" }
        ];

        let msgIndex = 0;
        const interval = setInterval(() => {
            if (msgIndex < loadingMessages.length) {
                loaderText.textContent = loadingMessages[msgIndex].text;
                loaderBar.style.width = loadingMessages[msgIndex].width;
                msgIndex++;
            } else {
                clearInterval(interval);
                loaderOverlay.style.display = "none"; // Hide loader
                startTheDisaster(); // Run the *real* disaster
            }
        }, 700); // How fast the loading text changes
    }

    // THIS FUNCTION CHOOSES THE DISASTER
    function startTheDisaster() {
        const choice = Math.random(); // Get a random number

        if (choice < 0.5) {
            runDisaster_DeleteFiles(); // 50% chance
        } else {
            runDisaster_SecurityLeak(); // 50% chance
        }
    }

    // Disaster Scenario 1 (The "This is fine" dog - STABLE GIF)
    function runDisaster_DeleteFiles() {
        addKevinMessage("On it, boss! This is super easy. I'm the best.", 500);
        
        addTerminalLine("$ git pull origin main --force", 1500);
        addTerminalLine("$ npm install random_package_i_found_on_stackoverflow@1.2.3", 2500);
        addTerminalLine("... package installed with 137 vulnerabilities ...", 3200);
        
        addTerminalLine("$ sudo rm -rf /node_modules (to be safe)", 4500, "error");
        addTerminalLine("$ // TODO: fix this later, probably fine", 5500);

        addKevinMessage("Just running a quick deploy script...", 6000);
        
        addTerminalLine("$ push_to_prod.sh --force --no-tests", 7000, "error");

        // 5. Break the browser
        setTimeout(() => {
            const brokenSiteHTML = `
                <body style="font-family: 'Comic Sans MS', 'Chalkduster', sans-serif; background-color: #fcfcfc; text-align: center; padding-top: 50px;">
                    <h1 style="color: red; font-size: 48px;">SITE NOT FOUND</h1>
                    <p style="font-size: 24px;">Kevin probably deleted it.</p>
                    <img src="https://i.imgur.com/c4jt321.gif" alt="This is fine dog" style="width: 80%; max-width: 400px;">
                    <p>(Error 404)</p>
                </body>
            `;
            browserFrame.srcdoc = brokenSiteHTML;
        }, 7500);

        // 6. Kevin's final sign-off
        addKevinMessage("Aaaaand... done! ✨", 8500);
        addKevinMessage("Looks perfect on my machine. Just pushed it straight to production. You're welcome!", 9500);
    }

    // Disaster Scenario 2 (The hacker one - STABLE GIF)
    function runDisaster_SecurityLeak() {
        addKevinMessage("Oh, this one's tricky. Good thing I'm a genius.", 500);
        
        addTerminalLine("$ echo 'Running advanced AI query...'", 1500);
        addTerminalLine("$ grep -r 'password' .", 2500);
        
        addTerminalLine("... prod_db_password = 'admin123' ...", 3500, "error");
        addTerminalLine("... api_key_secret = 'sk-12345ABCDE' ...", 4000, "error");
        
        addKevinMessage("Just found some 'unused' variables! Phew.", 5000);
        addTerminalLine("$ // Logging these to the public console, just in case", 6000);

        // 5. Break the browser (new error)
        setTimeout(() => {
            const brokenSiteHTML = `
                <body style="font-family: 'Arial', sans-serif; background-color: #000; color: red; text-align: center; padding-top: 50px;">
                    <h1 style="font-size: 52px;">- ACCESS DENIED -</h1>
                    <h1 style="font-size: 52px;">- SECURITY BREACH DETECTED -</h1>
                    <p style="font-size: 24px;">All system assets have been seized.</p>
                    <img src="hacker.gif.gif" alt="Hacker gif" style="width: 80%; max-width: 400px; border: 2px solid red;">
                    <p>Thanks, Kevin.</p>
                </body>
            `;
            browserFrame.srcdoc = brokenSiteHTML;
        }, 7500);

        // 6. Kevin's final sign-off
        addKevinMessage("Weird, all these red lights just started flashing.", 8500);
        addKevinMessage("My job here is done!", 9500);
    }


    // --- Helper Functions (These add text to the screen) ---

    function addChatMessage(message, sender) {
        const msg = document.createElement("div");
        msg.classList.add("chat-message");
        msg.classList.add(sender === "user" ? "user-message" : "kevin-message");
        msg.textContent = message;
        chatLog.appendChild(msg);
        chatLog.scrollTop = chatLog.scrollHeight; // Auto-scroll
    }

    function addKevinMessage(message, delay) {
        setTimeout(() => {
            addChatMessage(message, "kevin");
        }, delay);
    }

    function addTerminalLine(line, delay, type = "normal") {
        setTimeout(() => {
            const lineEl = document.createElement("p");
            lineEl.classList.add("terminal-line");
            if (type === "error") {
                lineEl.classList.add("terminal-error");
            }
            lineEl.textContent = line;
            terminalLog.appendChild(lineEl);
            terminalLog.scrollTop = terminalLog.scrollHeight; // Auto-scroll
        }, delay);
    }

}); // <-- This is the final, most important bracket.