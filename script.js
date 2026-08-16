document.addEventListener('DOMContentLoaded', () => {
    const actionBtn = document.getElementById('action-btn');
    const scene1_2_wrapper = document.getElementById('scene-1-2-wrapper');
    const heading = document.getElementById('main-heading');
    const message = document.getElementById('main-message');

    const scene3_wrapper = document.getElementById('scene-3-wrapper');
    const tapButtons = document.querySelectorAll('.tap-btn');
    const scene3NextBtn = document.getElementById('scene3-next-btn');
    
    // Aakhri scene ke variables
    const scene4_wrapper = document.getElementById('scene-4-wrapper');
    const letter = document.getElementById('letter'); 

    let currentScene = 1;

    actionBtn.addEventListener('click', () => {
        if (currentScene === 1) {
            scene1_2_wrapper.classList.add('fade-out');

            setTimeout(() => {
                // GIF change karne wali line yahan se hata di gayi hai
                heading.style.display = "none";
                message.innerHTML = "I know I hurt you... and I've been feeling<br>bad about it.";
                actionBtn.innerHTML = "Next &rarr;";

                scene1_2_wrapper.classList.remove('fade-out');
                currentScene = 2;
            }, 400);

        } else if (currentScene === 2) {
            scene1_2_wrapper.classList.add('fade-out');
            
            setTimeout(() => {
                scene1_2_wrapper.classList.remove('active');
                scene1_2_wrapper.classList.add('hidden');
                
                scene3_wrapper.classList.remove('hidden');
                scene3_wrapper.classList.add('active');
                
                currentScene = 3;
            }, 400);
        }
    });

    tapButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if(!btn.classList.contains('revealed')) {
                btn.classList.add('revealed');
            }
        });
    });

    scene3NextBtn.addEventListener('click', () => {
        scene3_wrapper.classList.add('fade-out');
        
        setTimeout(() => {
            scene3_wrapper.classList.remove('active');
            scene3_wrapper.classList.add('hidden');
            
            scene4_wrapper.classList.remove('hidden');
            scene4_wrapper.classList.add('active');
        }, 400);
    });

    // Letter open/close karne ka code
    if(letter) {
        letter.addEventListener('click', function() {
            this.classList.toggle('open');
        });
    }
});
