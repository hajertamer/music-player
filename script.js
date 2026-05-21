var audio = document.querySelector("audio");
// var audioContainer = document.getElementsByClassName("audio-container")
// var imageContainer = document.getElementsByClassName("image-container")
var image = document.images[0];
var songTitle = document.getElementById("songTitle");
// var volumeContainer = document.getElementsByClassName("volume-container")
// var durationContainer = document.getElementsByClassName("duration-container")
// var btnsContainer = document.getElementsByClassName("btns-container")
var volumeRange = document.getElementById("volumeRange");
var volumeValue = document.getElementById("volumeValue");
var durationTime = document.getElementById("durationTime");
var durationRange = document.getElementById("durationRange");
var totalDuration = document.getElementById("totalDuration");
var backward = document.getElementById("backward");
var forward = document.getElementById("forward");
var play = document.getElementById("play");
var pause = document.getElementById("pause");
var stop = document.getElementById("stop");
var mute = document.getElementById("mute");
var muteIcon = document.getElementsByClassName("fa-solid");
var speed = document.getElementById("speed");
var speedSelect = document.getElementById("speedSelect");

var audios = [
  {
    image: "images/Yumain o Leila.jpg",
    title: "Yumain o Leila",
    audio: "audios/JadaL-Yumain o Leilaجدل.mp3",
  },
  {
    image: "images/Al Tobah.jpg",
    title: "Al Tobah",
    audio: "audios/Jadal-Al Tobahجدل-التوبة.mp3",
  },
  {
    image: "images/Kanz.jpg",
    title: "Kanz",
    audio: "audios/JadaL-Kanzجدل.mp3",
  },
];

var currentIndex = 0;

function loadAudio(index) {
  image.src = audios[index].image;
  audio.src = audios[index].audio;
  songTitle.innerHTML = audios[index].title;
}
loadAudio(currentIndex);

audio.addEventListener("loadedmetadata", function () {
  volumeValue.innerHTML = audio.volume * 100;

  var min = Math.floor(audio.duration / 60);
  var sec = Math.floor(audio.duration % 60);

  min < 10
    ? (min = `0${Math.floor(audio.duration / 60)}`)
    : (min = Math.floor(audio.duration / 60));
  sec < 10
    ? (sec = `0${Math.floor(audio.duration % 60)}`)
    : (sec = Math.floor(audio.duration % 60));
  totalDuration.innerHTML = `${min}:${sec}`;
  durationRange.max = audio.duration;
});

play.addEventListener("click", function () {
  audio.play();
});
pause.addEventListener("click", function () {
  audio.pause();
});
document.addEventListener("keydown", function (event) {
  if (event.code === "Space") {
    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
  }
});

stop.addEventListener("click", function () {
  audio.pause();
  audio.currentTime = 0;
});

speed.addEventListener("click", function (e) {
  e.stopPropagation();
  speedSelect.classList.toggle("show");
});
speedSelect.addEventListener("change", function () {
  audio.playbackRate = parseFloat(this.value);
  speedSelect.classList.remove("show");
});

forward.addEventListener("click", function () {
  currentIndex = ++currentIndex % audios.length;
  loadAudio(currentIndex);
  audio.play();
});
backward.addEventListener("click", function () {
  currentIndex = (--currentIndex + audios.length) % audios.length;
  loadAudio(currentIndex);
  audio.play();
});

volumeRange.addEventListener("input", function () {
  audio.volume = volumeRange.value;
  if(volumeRange.value == 0){
    volumeValue.style.display = "none";
    mute.className = "fa-solid fa-volume-xmark";
  }else{
    mute.className = "fa-solid fa-volume-high";
    volumeValue.style.display = "block";
  }
});
audio.addEventListener("volumechange", function () {
  volumeRange.value = audio.volume;
  volumeValue.innerHTML = Math.floor(audio.volume * 100);
});

mute.addEventListener("click", function () {
  audio.muted = !audio.muted;
  if (audio.muted) {
    audio.volume = 0;
    volumeValue.style.display = "none";
    mute.className = "fa-solid fa-volume-xmark";
  } else {
    audio.volume = 1;
    mute.className = "fa-solid fa-volume-high";
    volumeValue.style.display = "block";
  }
});

durationRange.addEventListener("change", function () {
  audio.currentTime = durationRange.value;
});
audio.addEventListener("timeupdate", function () {
  durationRange.value = audio.currentTime;
  var min = Math.floor(audio.currentTime / 60);
  var sec = Math.floor(audio.currentTime % 60);

  min < 10
    ? (min = `0${Math.floor(audio.currentTime / 60)}`)
    : (min = Math.floor(audio.currentTime / 60));
  sec < 10
    ? (sec = `0${Math.floor(audio.currentTime % 60)}`)
    : (sec = Math.floor(audio.currentTime % 60));
  durationTime.innerHTML = `${min}:${sec}`;
});
