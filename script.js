const form = document.getElementById("shortenForm");
const longUrl = document.getElementById("longUrl");
const shortUrl = document.getElementById("shortUrl");
const result = document.getElementById("result");
const message = document.getElementById("message");
const copyBtn = document.getElementById("copyBtn");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    try {
        const url = new URL(longUrl.value.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Invalid URL");
        }

        const code = Math.random()
            .toString(36)
            .substring(2, 8);

        shortUrl.value = "https://linksnip.example/" + code;

        result.hidden = false;

        message.textContent =
            "Demo link generated successfully!";

    } catch (error) {
        result.hidden = true;

        message.textContent =
            "Please enter a valid HTTP or HTTPS URL.";
    }
});

longUrl.addEventListener("input", function() {
    result.hidden = true;
    message.textContent = "";
});

copyBtn.addEventListener("click", async function() {
    try {
        await navigator.clipboard.writeText(shortUrl.value);
        message.textContent = "Link copied!";
    } catch (error) {
        shortUrl.select();
        message.textContent =
            "Press Ctrl+C to copy the selected link.";
    }
});