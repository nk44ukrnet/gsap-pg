gsap.to('.card', {
    opacity: 1,
    scale: 1,
    duration: 5,
    onComplete: function() {
        console.log('Animation complete!');
        gsap.to('.card', {
            y: -20,
            repeat: -1,
            yoyo: true,
            duration: 0.5,
        })
    }
})