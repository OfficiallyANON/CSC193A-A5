function makeBigger() {
    document.getElementById("textInput").style.fontSize = "24pt";
}

function changeStyle() {
    const textArea = document.getElementById("textInput");
    const fancy = document.getElementById("fancyShmancy").checked;

    alert("Style changed!!!");
    textArea.style.fontWeight = fancy ? "bold" : "normal";
    textArea.style.color = fancy ? "blue" : "";
    textArea.style.textDecoration = fancy ? "underline" : "none";
}

function moo() {
    const textArea = document.getElementById("textInput");
    const sentences = textArea.value.toUpperCase().split(".");

    // The last part has no period after it, so only uppercase it.
    for (let i = 0; i < sentences.length - 1; i++) {
        const sentence = sentences[i];
        const trimmed = sentence.trimEnd();
        if (trimmed !== "") {
            sentences[i] = trimmed + "-Moo" + sentence.slice(trimmed.length);
        }
    }

    textArea.value = sentences.join(".");
}
