function openEnvelope() {
    const overlay = document.getElementById('envelope-overlay');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');
    
    // Add open class to animate envelope
    overlay.classList.add('open');
    
    // Attempt to play music
    bgMusic.play().catch(error => {
        console.log("Audio autoplay prevented by browser", error);
    });

    // After animation, fade out overlay and show main content
    setTimeout(() => {
        overlay.style.opacity = '0';
        
        // Show main content
        mainContent.classList.remove('hidden');
        mainContent.classList.add('visible');
        
        // Remove overlay completely after fade
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 1000);
        
        // Start slideshow after envelope opens
        startSlideshow();
        
    }, 1200); // Wait for flap and letter animation
}

// --- SLIDESHOW LOGIC ---
const playlistPhotos = [
    { url: "assets/kid1.webp", name: "Mateo", caption: "¡Gracias por enseñarme!", color: "#F4D03F" },
    { url: "assets/kid2.webp", name: "Valentina", caption: "Eres la mejor Miss", color: "#82E0AA" },
    { url: "assets/kid3.webp", name: "Lucas", caption: "Con mucho cariño", color: "#85C1E9" }
];

let currentPhotoIndex = 0;
let slideshowInterval = null;

function startSlideshow() {
    if (slideshowInterval) clearInterval(slideshowInterval);
    slideshowInterval = setInterval(() => {
        nextPhoto();
    }, 4000);
}

function nextPhoto() {
    const mainPolaroid = document.getElementById('main-polaroid');
    const bgLeft = document.getElementById('bg-polaroid-left');
    const bgRight = document.getElementById('bg-polaroid-right');
    
    // Fade out all
    mainPolaroid.classList.add('fade-out');
    bgLeft.style.opacity = '0';
    bgRight.style.opacity = '0';
    
    setTimeout(() => {
        currentPhotoIndex = (currentPhotoIndex + 1) % playlistPhotos.length;
        
        // Calculate indices for left and right
        const prevIndex = (currentPhotoIndex - 1 + playlistPhotos.length) % playlistPhotos.length;
        const nextIndex = (currentPhotoIndex + 1) % playlistPhotos.length;
        
        const currentItem = playlistPhotos[currentPhotoIndex];
        const prevItem = playlistPhotos[prevIndex];
        const nextItem = playlistPhotos[nextIndex];
        
        // Update main
        document.getElementById('slideshow-img').src = currentItem.url;
        document.getElementById('slideshow-caption').innerText = currentItem.caption;
        document.getElementById('slideshow-name').textContent = currentItem.name;
        document.getElementById('pencil-body').setAttribute('fill', currentItem.color);
        
        // Update left bg (previous)
        document.getElementById('bg-img-left').src = prevItem.url;
        document.getElementById('bg-name-left').textContent = prevItem.name;
        document.getElementById('bg-pencil-left').setAttribute('fill', prevItem.color);
        
        // Update right bg (next)
        document.getElementById('bg-img-right').src = nextItem.url;
        document.getElementById('bg-name-right').textContent = nextItem.name;
        document.getElementById('bg-pencil-right').setAttribute('fill', nextItem.color);
        
        // Fade in
        mainPolaroid.classList.remove('fade-out');
        bgLeft.style.opacity = '0.6';
        bgRight.style.opacity = '0.6';
    }, 500); // matches CSS transition
}

// --- VIDEO MODAL LOGIC ---
const videoModal = document.getElementById("videoModal");
const giftVideo = document.getElementById("gift-video");
const bgMusic = document.getElementById("bg-music");

function openVideoModal() {
    videoModal.classList.add("show");
    document.body.style.overflow = "hidden"; // Prevent scrolling
    // Pause background music if playing so they can hear the video
    if (!bgMusic.paused) {
        bgMusic.pause();
    }
}

function closeVideoModal() {
    videoModal.classList.remove("show");
    // Pause the video when closing the modal
    giftVideo.pause();
    document.body.style.overflow = "auto";
    
    // Fade out effect
    setTimeout(() => {
        if (!videoModal.classList.contains("show")) {
            videoModal.style.display = "none";
            setTimeout(() => { videoModal.style.display = ""; }, 50);
        }
    }, 300);
}

// Close modal when clicking outside the video
videoModal.addEventListener("click", function(e) {
    if (e.target === videoModal) {
        closeVideoModal();
    }
});
