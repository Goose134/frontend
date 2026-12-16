
const { createApp } = Vue;

createApp({
    data() {
        return {
            text: "",
            message: "",
            result: ""
        };
    },

    methods: {
        async sendData() {
            if (this.text.trim() === "") {
                this.message = "Введите текст.";
                return;
            }

            try {
                const response = await fetch(
                    "http://127.0.0.1:5000/save",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            text: this.text
                        })
                    }
                );

                if (!response.ok) {
                    throw new Error("Ошибка сервера");
                }

                const data = await response.json();

                this.message = data.message;

            } catch (error) {
                this.message = "Ошибка соединения с сервером.";
                console.error(error);
            }
        },

        async getData() {
            try {
                const response = await fetch(
                    "http://127.0.0.1:5000/data"
                );

                if (!response.ok) {
                    throw new Error("Ошибка сервера");
                }

                const data = await response.json();

                this.result = data.text;

            } catch (error) {
                this.result = "Ошибка соединения с сервером.";
                console.error(error);
            }
        }
    }
}).mount("#app");
