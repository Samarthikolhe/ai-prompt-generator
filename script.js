function generatePrompt() {
    const category = document.getElementById("category").value;
    const outputBox = document.getElementById("outputBox");

    let prompts = {
        instagram: [
            "Write a powerful Instagram caption about chasing dreams.",
            "Create a motivational caption for fitness transformation.",
            "Write a trendy caption for a travel photo."
        ],
        linkedin: [
            "Write a professional LinkedIn post about career growth.",
            "Share a lesson learned from a challenging project.",
            "Write a post about importance of continuous learning."
        ],
        coding: [
            "Build a full-stack app using Spring Boot and React.",
            "Create a real-time chat app using WebSocket.",
            "Develop a task manager with authentication."
        ],
        resume: [
            "Write a strong resume summary for a Java Developer.",
            "Create a resume summary for a fresher software engineer.",
            "Write a professional summary for full-stack developer."
        ]
    };

    let randomIndex = Math.floor(Math.random() * prompts[category].length);
    outputBox.innerText = prompts[category][randomIndex];
}