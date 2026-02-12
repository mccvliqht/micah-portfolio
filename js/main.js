
const allSliders = document.querySelectorAll('.slider-container');

allSliders.forEach((container) => {
    const train = container.querySelector('.slider-train');
    const prevBtn = container.querySelector('.prev-btn');
    const nextBtn = container.querySelector('.next-btn');
    
    const item = train.querySelector('li');
    const gap = 32; 
    const stepSize = item.offsetWidth + gap;

    let direction;

    nextBtn.addEventListener('click', () => {
        direction = -1; 
        train.style.transition = 'transform 0.4s ease-in-out';
        train.style.transform = `translateX(${-stepSize}px)`;
    });

    prevBtn.addEventListener('click', () => {
        direction = 1; 
        const lastItem = train.lastElementChild;
        train.prepend(lastItem); 
        
        train.style.transition = 'none';
        train.style.transform = `translateX(${-stepSize}px)`;
        
        setTimeout(() => {
            train.style.transition = 'transform 0.4s ease-in-out';
            train.style.transform = 'translateX(0)';
        }, 1);
    });

    train.addEventListener('transitionend', () => {
        if (direction === -1) {
            const firstItem = train.firstElementChild;
            train.appendChild(firstItem); 
            
            train.style.transition = 'none';
            train.style.transform = 'translateX(0)'; 
        }
    });
});