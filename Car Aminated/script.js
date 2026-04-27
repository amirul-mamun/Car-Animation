async function audioPlay() {
var audio = document.createElement('audio')
audio.setAttribute('src', './sound.mp3'); 
audio.loop=true;
await audio.play();
audio.volume = 0.5;

} 
audioPlay()