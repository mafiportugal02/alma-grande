// Array of videos
let videos = ['videos/1.mp4',  'videos/2.mp4' , 'videos/3.mp4' , 'videos/4.mp4', 'videos/5.mp4',  'videos/6.mp4' , 'videos/7.mp4' , 'videos/8.mp4', 'videos/9.mp4' , 'videos/10.mp4', 'videos/11.mp4',  'videos/12.mp4' , 'videos/13.mp4' , 'videos/14.mp4'];

// Function to handle arrow key presses
function handleKeyPress(event) {
    // Check which arrow key was pressed 37-> right an
    if (event.keyCode === 37 || event.keyCode === 65) {
        // Left arrow key was pressed, so go to the previous video
        goToPrevVideo();
    } else if (event.keyCode === 39 || event.keyCode === 68) {
        // Right arrow key was pressed, so go to the next video
        goToNextVideo();
    }
}

// Bind the function to the keydown event for the arrow keys
document.addEventListener("keydown", handleKeyPress);

// Get a reference to the carousel container and the arrow buttons
const carousel = document.getElementById('carousel');
const leftArrow = document.getElementById('left-arrow');
const rightArrow = document.getElementById('right-arrow');

// Create a <video> element for each video in the array
for (const src of videos) {
    const video = document.createElement('video');
    video.src = src;
    video.controls = true;
    video.autoplay=true;
    carousel.appendChild(video);
}

// Get a reference to the videos in the carousel
const carouselVideos = document.querySelectorAll('#carousel video');

// Set the index of the currently-displayed video
let currentIndex = 0;

// Show the first video
carouselVideos[currentIndex].style.display = 'block';

// Hide the other videos
for (let i = 0; i < carouselVideos.length; i++) {
    if (i !== currentIndex) {
        carouselVideos[i].style.display = 'none';
        //para no inicio os videos nao começarem logo todos a dar
        carouselVideos[i].pause();
    }
}

let btn_inicio = document.querySelector(".btn_inicio");


// Function to go to the previous video
function goToPrevVideo() {

    //se o vídeo não for o primeiro
    if(currentIndex!==0) {
        // Pause the current video
        carouselVideos[currentIndex].pause();

        // Hide the current video
        carouselVideos[currentIndex].style.display = 'none';

        // Decrement the current index, or reset it to the last video if we're at the beginning
        currentIndex = (currentIndex - 1 + carouselVideos.length) % carouselVideos.length;

        // Show the new video
        carouselVideos[currentIndex].style.display = 'block';

        // Reset the time position of the new video
        carouselVideos[currentIndex].currentTime = 0;
        //carouselVideos[currentIndex].setAttribute("autoplay","true");

        carouselVideos[currentIndex].play();
    }


    //se o vídeo for o ultimo
    if(currentIndex===carouselVideos.length-1 || currentIndex===0){
        btn_inicio.addEventListener("click", function(){
        });
        btn_inicio.setAttribute("style", "display:inline-block");
    }
    else{
        btn_inicio.setAttribute("style", "display:none");
    }
}

// Function to go to the next video
function goToNextVideo() {
    //se o vídeo não for o último
    if(currentIndex!==carouselVideos.length-1){
        // Pause the current video
        carouselVideos[currentIndex].pause();

        // Hide the current video
        carouselVideos[currentIndex].style.display = 'none';

        // Increment the current index, or reset it to the first video if we're at the end
        currentIndex = (currentIndex + 1) % carouselVideos.length;

        // Show the new video
        carouselVideos[currentIndex].style.display = 'block';

        // Reset the time position of the new video
        carouselVideos[currentIndex].currentTime = 0;

        carouselVideos[currentIndex].play();
        //carouselVideos[currentIndex].setAttribute("autoplay","true");
    }

    //se o vídeo for o ultimo
    if(currentIndex===carouselVideos.length-1 || currentIndex===0){
        btn_inicio.addEventListener("click", function(){
        });
        btn_inicio.setAttribute("style", "display:inline-block");
    }
    else{
        btn_inicio.setAttribute("style", "display:none");
    }
}

// Handle left arrow clicks
if (leftArrow) leftArrow.addEventListener('click', goToPrevVideo);

// Handle right arrow clicks
if (rightArrow) rightArrow.addEventListener('click', goToNextVideo);




