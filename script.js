class MiniChat {
    constructor(firstUserName, secondUserName, firstImage, secondImage) {

        this.firstInput = document.getElementById("firstInput");
        this.secondInput = document.getElementById("secondInput");
        this.firstSendMessageBtn = document.getElementById("firstSendMessageBtn");
        this.secondSendMessageBtn = document.getElementById("secondSendMessageBtn");
        this.typingIndicator = document.getElementById("typingIndicator");
        this.user = document.getElementById("user");
        this.messagesContainer = document.getElementById("messagesContainer");
        this.template = document.getElementById("messageTemplate");

        this.firstUserName = firstUserName;
        this.secondUserName = secondUserName;
        this.firstImage = firstImage;
        this.secondImage = secondImage;

        this.messages = JSON.parse(localStorage.getItem("messages")) || [];
        this.editingElement = null;
        this.typingTime = null;

        this.loadMessages();
        this.events();
    }

    events() {
        this.firstInput.addEventListener("input", () => this.showIndicator(this.firstUserName));
        this.secondInput.addEventListener("input", () => this.showIndicator(this.secondUserName));

        this.firstSendMessageBtn.addEventListener("click", () => {
            this.sendMessage(this.firstInput, this.firstImage);
            this.typingIndicator.style.display = "none";
            closeBtn.classList.add("hidden")
        })
        this.secondSendMessageBtn.addEventListener("click", () => {
            this.sendMessage(this.secondInput, this.secondImage);
            this.typingIndicator.style.display = "none";
        })
        this.firstInput.addEventListener("keydown", e => {
            if (e.key === "Enter") {
                this.sendMessage(this.firstInput, this.firstImage);
                this.typingIndicator.style.display = "none";
            }
        });
        this.secondInput.addEventListener("keydown", e => {
            if (e.key === "Enter") {
                this.sendMessage(this.secondInput, this.secondImage);
                this.typingIndicator.style.display = "none";
            }
        });
    }

    showIndicator(username) {
        this.user.textContent = username;
        this.typingIndicator.style.display = "block";
        clearTimeout(this.typingTime);
        this.typingTime = setTimeout(() => {
            this.typingIndicator.style.display = "none";
        }, 1000);
    }

    loadMessages() {
        this.messages.forEach(msg => this.newMessage(msg.message, msg.img, msg.id));
    }

    newMessage(messageText, userImg, id = null) {
        const messageElement = this.template.content.cloneNode(true).children[0];
        const img = messageElement.querySelector("img");
        const textSpan = messageElement.querySelector("span");
        const btnsBox = messageElement.querySelector(".btnsBox");
        const editBtn = messageElement.querySelector(".editBtn");
        const delBtn = messageElement.querySelector(".delBtn");
        const closeBtn = messageElement.querySelector(".closeBtn");

        img.src = userImg;
        textSpan.textContent = messageText;
        this.messagesContainer.appendChild(messageElement);

        if (id) {
            messageElement.messageId = id;
        } else {
            const msgObj = { id: Date.now(), message: messageText, img: userImg };
            this.messages.push(msgObj);
            messageElement.messageId = msgObj.id;
            localStorage.setItem("messages", JSON.stringify(this.messages));
        }

        delBtn.addEventListener("click", () => {
            this.deleteMessage(messageElement);
        });

        editBtn.addEventListener("click", () => {
            const input = userImg.includes("first") ? this.firstInput : this.secondInput;
            input.value = textSpan.textContent;
            this.editingElement = textSpan;
            this.editingElement.messageId = messageElement.messageId;
            closeBtn.classList.remove("hidden");
            btnsBox.classList.remove("group-hover:block");
            input.focus();
        });

        closeBtn.addEventListener("click", () => {
            this.editingElement = null;
            const input = userImg.includes("first") ? firstInput : secondInput;
            input.value = "";
            closeBtn.classList.add("hidden")
            btnsBox.classList.add("group-hover:block")
        })
    }

    sendMessage(inputElement, image) {
        const newText = inputElement.value.trim();
        if (!newText) return;
        const closeBtn = document.querySelector(".closeBtn");

        if (this.editingElement) {
            const msgObj = this.messages.find(msg => msg.id === this.editingElement.messageId);
            if (msgObj) {
                msgObj.message = newText;
                localStorage.setItem("messages", JSON.stringify(this.messages));
            }
            closeBtn.classList.add("hidden");
            this.editingElement.textContent = newText;
            this.editingElement = null;
            inputElement.value = "";
            return;
        }
        this.newMessage(newText, image);
        inputElement.value = "";
    }

    deleteMessage(messageElement) {
        this.messages = this.messages.filter(msg => msg.id !== messageElement.messageId);
        localStorage.setItem("messages", JSON.stringify(this.messages));
        messageElement.remove();
    }
}

new MiniChat("Мария", "Марк", "person/first.webp", "person/second.jpg");
