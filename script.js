let speech = new SpeechSynthesisUtterance();

let voices = [];
let voiceSelect = document.querySelector('select');

window.speechSynthesis.onvoiceschanged = () => {
    voices = window.speechSynthesis.getVoices();
    speech.voice = voices[0];

     voices.forEach((voice, i) => {
        let option = new Option(voice.name, i);
        voiceSelect.options.add(option);
    });
}


document.querySelector('#speak-btn').addEventListener("click", () => {
    speech.text = document.querySelector('#text-input').value;
    window.speechSynthesis.speak(speech);

})

document.querySelector('#text-input').addEventListener('input', (event) => {
    const charCount = event.target.value.length;
    document.querySelector('.char-count').textContent = `${charCount} characters`;
});
