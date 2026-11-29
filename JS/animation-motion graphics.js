(() =>{
    const works =[
        {
            title: '"Morning Routine" Rotoscope',
            desc: 'A rotoscoping project of me waking up, checking my phone, and going back to sleep. Throughout the animation, my form shifts into different beings inspired by characters from the game "Yume Nikki".',
            thumb: '../IMAGES/PROJECTS/ANIMATION/VIDEO PLAYER - 1.png', 
            video: 'https://youtube.com/shorts/f-swf4cuVWs?feature=share'
        },
        {
            title: '"House" Animation Teaser',
            desc: 'A teaser from a group work project for a movie concept titled "House". The main story revolves around a boy trying to move on from a traumatized childhood by moving out for college and finding new friends. However, he is met with a house that shifts and changes forms, endangering both him and his new friends. The story follows the boy coming to terms with his trauma.',
            thumb: '../IMAGES/PROJECTS/ANIMATION/VIDEO PLAYER - 2.png', 
            video: 'https://youtu.be/blmo6Bcks-I'
        },
        {
            title: 'Self Introduction Motion Graphics',
            desc: 'A short self-introduction video presented through motion graphics.',
            thumb: '../IMAGES/PROJECTS/ANIMATION/VIDEO PLAYER - 3.png', 
            video: 'https://youtu.be/3HX_lqmuRbA'
        },
        {
            title: 'Character Design Walk Sequence',
            desc: 'A walk sequence animation for an original character.',
            thumb: '../IMAGES/PROJECTS/ANIMATION/VIDEO PLAYER - 4.png', 
            video: 'https://youtu.be/0GqOMmQIQsc'
        }
    ];

    works.forEach(w => { new Image().src = w.thumb; });

    const thumb = document.querySelector('.tv-thumb'); // TV screen image
    const titleEl = document.querySelector('.tv-title'); // title under the TV
    const descEl = document.querySelector('.tv-desc'); // description under the title
    if (!thumb || !titleEl || !descEl) return; 

    let index = 0; // which work is being shown; based on item order of the 'work' list

    // show current work
    function render(){
        const w = works[index];
        thumb.src = w.thumb;
        thumb.alt = `Thumbnail of ${w.title}`;
        titleEl.textContent = w.title;
        descEl.textContent = w.desc;
    }
    
    render();

    // arrow function
    function go(step) {
        index = (index + step + works.length) % works.length;
        thumb.classList.add('is-changing');           // fade out
        setTimeout(() => {
            render();                                 // swap image, title and description
            thumb.classList.remove('is-changing');    // fade back in
        }, 150);
    }

    document.querySelector('.tv-prev').addEventListener('click', () => go(-1));
    document.querySelector('.tv-next').addEventListener('click', () => go(1));

    // play button opens the YouTube video in a new tab
    document.querySelector('.tv-play').addEventListener('click', () => {
        window.open(works[index].video, '_blank', 'noopener');
    });

})();