document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('videoModal');
    const openBtn = document.getElementById('openModal');
    const closeBtn = document.getElementById('closeModal');
    const videoPlayer = document.getElementById('videoPlayer');
    const videoSrc = videoPlayer.src;

    openBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        videoPlayer.src = '';
        videoPlayer.src = videoSrc;
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
            videoPlayer.src = '';
            videoPlayer.src = videoSrc;
        }
    });
});
