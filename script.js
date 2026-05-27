document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("commandInput");
    const output = document.getElementById("output");
    const terminal = document.getElementById("terminal-container");
    const hint = document.getElementById("autocompleteHint");
    const mirror = document.getElementById("inputMirror");

    let commandHistory = [];
    let historyIndex = -1;

    const helpMessage = `
    <b>💻 System Commands:</b><br>
    <b>help or h</b>       - Show available commands<br>
    <b>clear or cls</b>    - Clear the terminal<br>
    <b>neofetch or fetch</b> - Display portfolio information<br>
    <br>
    <b>👤 Personal Information:</b><br>
    <b>whoami</b>     - Display my identity<br>
    <b>skills</b>     - Show my technical skills<br>
    <b>projects</b>   - List my featured projects<br>
    <b>experience</b> - Display internship experience<br>
    <b>education</b>  - Display educational background<br>
    <b>others</b>     - Show professional strengths<br>
    <br>
    <b>🌐 Online Profiles:</b><br>
    <b>linkedin or ln</b>  - Open my LinkedIn<br>
    <b>github or gh</b>    - GitHub profile<br>
    <br>
    <b>📄 Documents:</b><br>
    <b>resume or r</b>     - Download my resume<br>
    `;

    const commands = {
        help: helpMessage,

        neofetch: () => {
            let currentTime = new Date().toLocaleTimeString();

            return `
<b>Rishi Mulchandani</b><br>
Cybersecurity Analyst Intern<br><br>

University: Bennett University<br>
Email: rishimulchandani@gmail.com<br>
LinkedIn: linkedin.com/in/rishi-mulchandani<br>
Time: ${currentTime}
`;
        },

        github: () => {
    return `
    GitHub profile currently being configured.
    Portfolio source code will be available soon.
    `;
},

        linkedin: () => {
            window.open(
                "https://www.linkedin.com/in/rishi-mulchandani",
                "_blank"
            );

            return `Opening <a href="https://www.linkedin.com/in/rishi-mulchandani" target="_blank" class="custom-link">LinkedIn/Rishi-Mulchandani</a>...`;
        },

        whoami: `
        <b>Rishi Mulchandani</b><br><br>

        Cybersecurity Analyst Intern and Computer Science student specializing in Cybersecurity at Bennett University.

        Passionate about understanding how systems work behind the scenes, securing digital infrastructure, and continuously expanding practical cybersecurity knowledge through projects, coursework, and professional experience.
        `,

        skills: `
        <b>Cybersecurity</b><br>
        • Security Monitoring<br>
        • Log Analysis<br>
        • Vulnerability Assessment<br>
        • Network Security<br>
        • System Security<br><br>

        <b>Programming</b><br>
        • Python<br>
        • C++<br>
        • SQL<br><br>

        <b>Tools & Technologies</b><br>
        • Linux<br>
        • Wireshark<br>
        • MySQL<br>
        • React.js<br><br>

        <b>Professional Skills</b><br>
        • Communication<br>
        • Presentation Skills<br>
        • Team Collaboration<br>
        • Active Observation<br>
        • Problem Solving<br>
        `,

        experience: `
        <b>Cybersecurity Analyst Intern</b><br>
        Lysandra Group of Companies<br>
        May 2026 – Present<br><br>

        • Collaborate on security documentation, risk assessments, and compliance-related activities.<br>
        • Research emerging cybersecurity threats, attack techniques, and mitigation strategies.<br>
        • Gain practical exposure to cybersecurity tools, security operations, and network security concepts.<br>
        • Develop industry-level understanding of security practices through hands-on learning and team collaboration.<br>
        `,

        education: `
        <b>B.Tech Computer Science</b><br>
        Cybersecurity Specialization<br><br>

        Bennett University<br>
        2024 – 2028<br><br>

        Current GPA: 5.89 / 10<br><br>

        <b>Relevant Coursework</b><br>
        • Linux and Shell Programming<br>
        • System and Network Security<br>
        `,

        projects: `
        <b>Featured Projects</b><br><br>

        <b>CampusAid</b><br>
        Online grievance complaint and management system featuring role-based dashboards and AI integration.<br><br>

        Technologies: React.js, HTML, CSS, MySQL<br><br>

        Contributions:<br>
        • Frontend development and UI improvements<br>
        • Workflow and user experience enhancement<br>
        • Real-time grievance tracking functionality<br><br>

        <b>Expense Tracker System</b><br>
        Expense management application designed to simplify tracking of daily expenses and financial activities.<br><br>

        Technologies: Python, MySQL, SwingX<br><br>

        Contributions:<br>
        • Database creation and management<br>
        • Frontend development<br>
        • Workflow optimization and expense tracking<br>
        `,

        others: `
        <b>Professional Strengths</b><br><br>

        • Strong curiosity for understanding how systems function internally.<br>
        • Analytical mindset with attention to detail.<br>
        • Effective communication and presentation abilities.<br>
        • Collaborative team player and active learner.<br>
        • Passionate about cybersecurity, technology, and continuous growth.<br>
        `,

        resume: () => {
    const link = document.createElement("a");

    link.href = "CV Rishi Mulchandani.docx";

    link.download = "CV Rishi Mulchandani.docx";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    return "Downloading resume...";
},

        clear: () => resetTerminal(),
        exit: () => resetTerminal(),
    };

    const aliases = {
        gh: "github",
        ln: "linkedin",
        r: "resume",
        cls: "clear",
        h: "help",
        fetch: "neofetch"
    };

    const commandList = Object.keys(commands).concat(Object.keys(aliases));

    function processCommand(cmd) {
        cmd = cmd.toLowerCase();
        if (!cmd) return;

        commandHistory.push(cmd);
        historyIndex = commandHistory.length;

        if (aliases[cmd]) cmd = aliases[cmd];
        if (cmd === "clear" || cmd === "exit") return resetTerminal();

        let response =
            typeof commands[cmd] === "function"
                ? commands[cmd]()
                : commands[cmd] || getClosestCommand(cmd);

        appendCommand(cmd, response);
    }

    function resetTerminal() {
        output.innerHTML = `<div class="help-message">Type 'help' to see available commands.</div>`;
        input.value = "";
        hint.textContent = "";
    }

    function appendCommand(command, result) {
        const commandLine = document.createElement("div");
        commandLine.classList.add("command-line");
        commandLine.innerHTML = `<span class="prompt">λ</span> ${command}`;
        output.appendChild(commandLine);

        const resultLine = document.createElement("div");
        resultLine.classList.add("command-result");
        resultLine.innerHTML = result;
        output.appendChild(resultLine);

        input.scrollIntoView({ behavior: "smooth" });
    }

    function getClosestCommand(inputCmd) {
        const closestMatch = commandList.find(cmd =>
            cmd.startsWith(inputCmd)
        );

        return closestMatch
            ? `Did you mean <b>${closestMatch}</b>?`
            : `Command not found: ${inputCmd}`;
    }

    function updateAutocompleteHint() {
        const currentInput = input.value;

        if (!currentInput) {
            hint.textContent = "";
            return;
        }

        const match = commandList.find(cmd =>
            cmd.startsWith(currentInput)
        );

        if (match) {
            hint.textContent = match.slice(currentInput.length);
            mirror.textContent = currentInput;
            hint.style.left = mirror.offsetWidth + "px";
        } else {
            hint.textContent = "";
        }
    }

    function autocompleteCommand() {
        const currentInput = input.value;

        if (!currentInput) return;

        const match = commandList.find(cmd =>
            cmd.startsWith(currentInput)
        );

        if (match) input.value = match;

        hint.textContent = "";
    }

    function createCommandBar() {
        const bar = document.getElementById("command-bar");

        const allCommands = Object.keys(commands);

        [...allCommands]
            .sort()
            .forEach(cmd => {
                const button = document.createElement("button");

                button.textContent = cmd;
                button.dataset.cmd = cmd;

                button.addEventListener("click", () =>
                    processCommand(cmd)
                );

                bar.appendChild(button);
            });
    }

    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();

            processCommand(input.value.trim());

            input.value = "";
            hint.textContent = "";

        } else if (
            event.key === "ArrowRight" ||
            event.key === "Tab"
        ) {
            event.preventDefault();
            autocompleteCommand();

        } else if (event.key === "ArrowUp") {
            event.preventDefault();

            if (historyIndex > 0) {
                historyIndex--;
                input.value = commandHistory[historyIndex];
            }

        } else if (event.key === "ArrowDown") {
            event.preventDefault();

            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                input.value = commandHistory[historyIndex];
            } else {
                historyIndex = commandHistory.length;
                input.value = "";
            }
        }
    });

    input.addEventListener("input", updateAutocompleteHint);

    terminal.addEventListener("click", () => input.focus());

    resetTerminal();
    createCommandBar();
});