class QAItem {

    constructor(question, answer) {
        this.question = question;
        this.answer = answer;
    }

    toggle(itemElement) {
        itemElement.classList.toggle("active");

        const icon = itemElement.querySelector(".icon");

        if (itemElement.classList.contains("active")) {
            icon.textContent = "-";
        } else {
            icon.textContent = "+";
        }
    }

    render() {
        const container = document.createElement("div");
        container.className = "qa-item";

        container.innerHTML = `
            <div class="question">
                ${this.question}
                <span class="icon">+</span>
            </div>
            <div class="answer">${this.answer}</div>
        `;

        container.querySelector(".question").addEventListener("click", () => {
            this.toggle(container);
        });

        return container;
    }
}

const faqData = [
    new QAItem(
        "What is JavaScript?",
        "JavaScript is a programming language used to create interactive web pages."
    ),

    new QAItem(
        "What is Object-Oriented Programming?",
        "Object-Oriented Programming (OOP) is a programming style that uses objects and classes to organize code."
    ),

    new QAItem(
        "What is an event listener?",
        "An event listener is a function that waits for user actions like clicking or typing and then runs code."
    )
];

const faqContainer = document.getElementById("faq-container");

faqData.forEach(item => {
    faqContainer.appendChild(item.render());
});