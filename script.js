const input = document.getElementById("command-input");
const output = document.getElementById("terminal-output");

input.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        let cmd = input.value.trim();
        print("> " + cmd);
        handleCommand(cmd);
        input.value = "";
    }
    // input runs the print fun. that add para at last of the output and as input was below of output so it is still at the below of output it just had shifted dowwards due to para addtion at the lst of output.
});


function printbig(text) {
    let l = document.createElement("p");
    l.textContent = text;
    l.style.fontSize = "30px";
    output.appendChild(l);
    output.scrollTop = output.scrollHeight;
}

function print(text) {
    let p = document.createElement("p");
    p.textContent = text;
    output.appendChild(p);
    output.scrollTop = output.scrollHeight;
}

function handleCommand(cmd) {
    switch(cmd.toLowerCase()) {
        case "help":
            print("Commands: about,skills, projects, education, certifications, contact, clear");
            break;

        case "about":
            print("I am a Frontend Developer and problem solver currently pursuing a Bachelor of Engineering in Electronics and Communication Engineering. I enjoy building responsive web applications as well as solving algorithmic problems using C++.");
            print("I have a strong foundation in HTML, CSS, and JavaScript, along with a growing understanding of Data Structures and Algorithms. My approach focuses on writing clean, efficient code and building interactive user experiences.");
            print("I am continuously improving my problem-solving skills and exploring new technologies to become a well-rounded software developer.");
            break;

        case "skills":
            printbig("Frontend Development")
            print("HTML: Structuring clean and semantic web pages for better accessibility and performance.")
            print("CSS: Designing responsive and visually consistent layouts across different devices.")
            print("JavaScript: Building interactive and dynamic web experiences using event-driven logic.")
            printbig("Programming & DSA")
            print("C++: Writing efficient and structured code with a focus on performance and logic building.")
            print("Data Structures & Algorithms: Applying optimized approaches to solve computational problems effectively.")
            
            printbig("DSA Concepts")
            print("Arrays & Strings: Handling data efficiently through traversal, manipulation, and pattern-based solutions.")
            print("Sorting & Searching: Implementing efficient techniques to organize and retrieve data.")
            print("STL: Using vectors and basic containers to simplify and optimize coding.")
            print("Time & Space Complexity: Analyzing and optimizing code for better performance and scalability.")
            printbig("Frontend Concepts")
            print("DOM Manipulation: Dynamically updating web content and structure using JavaScript.Event Handling: Managing user interactions to create responsive and interactive interfaces.")
            print("Responsive Web Design: Ensuring seamless user experience across mobile, tablet, and desktop devices.")
            print("Algorithmic Thinking: Structuring solutions logically to improve efficiency and clarity in code.")
            printbig("Tools")
            print("Visual Studio Code: Writing and debugging code efficiently with a powerful development environment.")
            print("Browser Developer Tools: Inspecting, debugging, and optimizing web applications in real time.")
            print("Git: Managing version control to track changes and collaborate effectively.")
            print("GitHub: Hosting, sharing, and showcasing projects with proper version history.")
           

            break;
        case "projects":
              printbig("Developed a responsive chess web application with voice-controlled piece movement and dynamic gameplay features.")
            print("Implemented chess logic using chess.js for accurate move validation and game rules.")
            print("Added voice command functionality to control moves, enhancing accessibility and user interaction.")
            print("Designed a customizable UI with dynamic color themes for improved user experience.")
            print("Built a fully responsive interface for seamless experience across devices.")
            print("Enabled switching between human vs human and human vs AI gameplay modes.")
            print("Tech: HTML, CSS, JavaScript, chess.js, chessboard.js.")
            break;
              printbig("Rock Paper Scissors Game")
            print("Built an interactive browser-based game using JavaScript with randomized logic and real-time user interaction.")
            print("Applied logical decision-making (similar to basic algorithms).")
            print("Used event handling and DOM manipulation")
            print("Designed engaging UI for better user experience")
            break;

        case "education":
             printbig("Bachelor of Engineering (Electronics & Communication Engineering)")
            print("Oriental Institute of Science and Technology, Bhopal (2023 – 2027)")
             printbig("Higher Secondary (Class XII – PCM) – Sunbeam School, Mau (2023)")
            print("Completed with a focus on Physics, Chemistry, and Mathematics, ranking in the top 10% of the batch.")
             printbig("Secondary School (Class X) – Sunbeam School, Mau (2021)")
            print("Achieved strong academic performance, securing a position among the top 10% of the batch.")
           
            break;
        case "certifications":
            printbig("JavaScript Essentials 1 – Cisco Networking Academy")
            print("Gained foundational knowledge of JavaScript, including programming concepts, logic building, and core web development skills.")
            printbig("C++ Problem Solving – CodinGame (CoderPad)")
            print("Strengthened problem-solving abilities and coding logic using C++ through practical challenges and exercises.")
            break;
        case "contact":
            print("Email:ashutosh9454718823@email.com");
            print("Phone no: 7355562687");
            break;

        case "clear":
            output.innerHTML = "";
           

            break;

        default:
            print("Command not found");
    }
}