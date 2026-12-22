async function testOllama() {
    try {
        const response = await fetch(
            "http://localhost:11434/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "qwen3:1.7b",
                    stream: false,
                    think: false,
                    messages: [{
                        role: "user",
                        content: "Extract technical skills: I know React, JavaScript and MongoDB."
                    }]
                }),
                signal: AbortSignal.timeout(300000)
            }
        );

        if (!response.ok) {
            throw new Error(`Ollama error: ${response.status}`);
        }

        const data = await response.json();

        console.log("AI Response:", data.message.content);

    } catch (error) {
        console.log("Connection error:", error.message);
    }
}

testOllama();