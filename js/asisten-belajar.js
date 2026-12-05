
// ===== CHAT KA SOFI =====
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");

let chatHistory = [];

function tampilkanPesan(pesan, tipe) {
    const elemen = document.createElement("div");
    elemen.className = tipe === "user" ? "user-message" : "bot-message";
    elemen.textContent = pesan;

    chatMessages.appendChild(elemen);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return elemen;
}

chatForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const pesan = chatInput.value.trim();
    if (!pesan) return;

    tampilkanPesan(pesan, "user");
    chatInput.value = "";
    chatInput.disabled = true;

    const indikator = tampilkanPesan(
        "Ka Sofi lagi buat keputusan...",
        "bot"
    );

    try {
        const response = await fetch("[https://ka-sofi-backend.vercel.app/api/chat](https://ka-sofi-backend.vercel.app/api/chat)", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: pesan,
                history: chatHistory
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Terjadi kesalahan.");
        }

        indikator.textContent = data.reply;

        // Tampilkan rumus matematika dengan MathJax
        if (window.MathJax?.typesetPromise) {
            await MathJax.typesetPromise([indikator]);
        }

        chatHistory.push(
            { role: "user", content: pesan },
            { role: "assistant", content: data.reply }
        );

    } catch (error) {
        indikator.textContent =
            "Maaf, koneksi ke Ka Sofi bermasalah. Coba lagi, ya.";

        console.error("Kesalahan chat:", error);

    } finally {
        chatInput.disabled = false;
        chatInput.focus();
    }
});
