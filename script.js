// 🔥 Large Paragraphs
let texts = [

`In the modern world, technology continues to reshape nearly every aspect of human life in ways that were once unimaginable. From the way people communicate to how businesses operate, digital transformation has become a central force driving progress. The internet has enabled instant access to information, allowing individuals to learn, explore, and innovate at unprecedented speeds. At the same time, this rapid advancement has introduced new challenges, such as maintaining data privacy, managing digital distractions, and ensuring ethical use of artificial intelligence. As society becomes more interconnected, it is increasingly important for individuals to develop strong digital literacy skills, critical thinking abilities, and adaptability. `,

`Developing a high level of typing proficiency requires consistent effort, discipline, and the willingness to improve gradually over time. Typing is not merely a mechanical skill but a cognitive process that involves coordination between the brain and fingers. As individuals practice regularly, they begin to build muscle memory, which allows them to type without consciously thinking about each key press. This automatic behavior significantly increases speed and reduces mental strain. However, speed should never come at the cost of accuracy, especially in the early stages of learning. By focusing on correct finger placement and maintaining a steady rhythm, learners can gradually increase their typing speed while minimizing errors. Over time, consistent practice leads to improved confidence, better productivity, and enhanced communication skills, making typing an essential ability in both academic and professional environments.`,

`The concept of productivity has evolved significantly in recent years, especially with the rise of remote work and digital collaboration tools. Individuals are no longer confined to traditional office environments and can work from virtually anywhere with an internet connection. While this flexibility offers numerous advantages, it also requires a higher level of self-discipline and time management. Effective productivity is not about working longer hours but about working smarter by prioritizing tasks, minimizing distractions, and maintaining focus. Tools such as task managers, time tracking applications, and automation software can help streamline workflows and improve efficiency. However, true productivity ultimately depends on an individual's mindset, habits, and ability to stay consistent. Balancing work with rest, maintaining a healthy lifestyle, and setting clear goals are equally important factors in achieving long-term success and well-being.`,

`Reading and writing are fundamental skills that form the basis of communication and knowledge sharing. In the digital age, these skills have become even more critical as individuals interact through emails, messages, reports, and online platforms. Strong reading skills enable individuals to comprehend complex information quickly, while effective writing allows them to express ideas clearly and persuasively. Typing plays a crucial role in bridging these two skills, as it serves as the primary method of translating thoughts into written form in a digital environment. By improving typing speed and accuracy, individuals can communicate more efficiently, complete tasks faster, and reduce the time spent on revisions. This, in turn, leads to increased productivity and better overall performance in both personal and professional settings.`,

`Human learning is a continuous process that extends far beyond formal education. While schools and universities provide foundational knowledge, true learning occurs through experience, experimentation, and self-reflection. In today's fast-paced world, the ability to learn new skills quickly has become more valuable than ever. Individuals must be willing to step out of their comfort zones, embrace challenges, and adapt to changing circumstances. Technology has made learning more accessible, with countless online resources, courses, and tutorials available at one's fingertips. However, access to information alone is not enough; it is the application of knowledge that leads to meaningful growth. By practicing regularly, seeking feedback, and staying curious, individuals can achieve mastery in various fields and continuously improve themselves over time.`

];

// 🎯 Random paragraph
let paragraph = texts[Math.floor(Math.random() * texts.length)];

// Elements
let textBox = document.getElementById("text");
let input = document.getElementById("input");
let timerDisplay = document.getElementById("timer");
let wpmDisplay = document.getElementById("wpm");
let accuracyDisplay = document.getElementById("accuracy");
let progressBar = document.getElementById("progressBar");

// Setup text
let characters = paragraph.split("");
textBox.innerHTML = characters.map(c => `<span>${c}</span>`).join("");
let spans = document.querySelectorAll("#text span");

// Timer
let startTime;
let interval;
let selectedTime = 60;
let timer = selectedTime;

// ⏱️ Set Time
function setTime(seconds) {
    selectedTime = seconds;
    timer = seconds;
    timerDisplay.innerText = "⏱️ " + seconds;
}

// ⏱️ Start Timer
function startTimer() {
    startTime = new Date().getTime();
    timer = selectedTime;

    interval = setInterval(() => {
        timer--;
        timerDisplay.innerText = "⏱️ " + timer;

        if (timer === 0) {
            clearInterval(interval);
            input.disabled = true;
            calculateResult();
        }
    }, 1000);
}

// ⌨️ Typing
input.addEventListener("input", function () {

    if (!interval) startTimer();

    let value = input.value;

    spans.forEach((span, i) => {
        span.classList.remove("correct", "wrong", "current");

        if (i < value.length) {
            if (value[i] === characters[i]) {
                span.classList.add("correct");
            } else {
                span.classList.add("wrong");
            }
        }
    });

    // current cursor
    if (value.length < spans.length) {
        spans[value.length].classList.add("current");
    }

    // progress
    let progress = (value.length / characters.length) * 100;
    progressBar.style.width = progress + "%";

    // WPM
    let timePassed = (new Date().getTime() - startTime) / 1000 / 60;
    let words = value.trim().split(/\s+/).length;
    let wpm = Math.round(words / timePassed);
    wpmDisplay.innerText = "⚡ WPM: " + (wpm || 0);

    // Accuracy
    let correct = 0;
    for (let i = 0; i < value.length; i++) {
        if (value[i] === characters[i]) correct++;
    }

    let accuracy = Math.round((correct / characters.length) * 100);
    accuracyDisplay.innerText = "🎯 Accuracy: " + accuracy + "%";

    // 🔥 NEW: Paragraph complete
    if (value.length === characters.length) {
        clearInterval(interval);
        input.disabled = true;
        calculateResult();
    }
});
function calculateResult() {
    let value = input.value;

    let correct = 0;
    for (let i = 0; i < value.length; i++) {
        if (value[i] === characters[i]) correct++;
    }

    let accuracy = Math.round((correct / characters.length) * 100);

    let wpm = parseInt(wpmDisplay.innerText.replace("⚡ WPM: ", "")) || 0;

    // 🔥 SAVE HISTORY (FIRST)
    let history = JSON.parse(localStorage.getItem("typingHistory")) || [];

    let record = {
        date: new Date().toLocaleDateString(),
        time: selectedTime / 60 + " min",
        wpm: wpm,
        accuracy: accuracy
    };

    history.push(record);
    localStorage.setItem("typingHistory", JSON.stringify(history));

    console.log("Saved:", record); // debug

    // ✅ SHOW RESULT SCREEN
    document.getElementById("resultScreen").classList.remove("hidden");

    document.getElementById("finalWPM").innerText =
        "⚡ Speed: " + wpm + " WPM";

    document.getElementById("finalAccuracy").innerText =
        "🎯 Accuracy: " + accuracy + "%";

    // 🔥 Refresh history UI
    loadHistory();
}
// 🔁 Restart
function restartTest() {
    location.reload();
}
// Save History
let history = JSON.parse(localStorage.getItem("typingHistory")) || [];

let record = {
    date: new Date().toLocaleDateString(),
    time: selectedTime / 60 + " min",
    wpm: wpm,
    accuracy: accuracy + "%"
};

history.push(record);

localStorage.setItem("typingHistory", JSON.stringify(history));
function loadHistory() {
    let history = JSON.parse(localStorage.getItem("typingHistory")) || [];
    let table = document.getElementById("historyData");

    table.innerHTML = "";

    history.forEach(item => {
        let row = `
            <tr>
                <td>${item.date}</td>
                <td>${item.time}</td>
                <td>${item.wpm}</td>
                <td>${item.accuracy}%</td>
            </tr>
        `;
        table.innerHTML += row;
    });
}