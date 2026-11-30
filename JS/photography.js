// PUPILS
const pupils = document.querySelectorAll(".pupil");
const header = document.querySelector("header");
const maxMove = header.offsetWidth * 0.019; // maximum movement in pixels - this is so that the pupils don't move outside the eye sockets
const pixelStep = pupils[0].offsetWidth / 12; // size of each step in pixels

let eyeCenters = [];

function measureEyes() {
    eyeCenters = [];
    pupils.forEach(function (pupil) {
        // default position
        pupil.style.setProperty("--dx", '0px');
        pupil.style.setProperty("--dy", '0px');
        const box = pupil.getBoundingClientRect();
        eyeCenters.push({
            x: box.left + window.scrollX + box.width / 2,
            y: box.top + window.scrollY + box.height / 2
        });
    })
    let maxMove, pixelStep;

    function measureEyes() {
        maxMove = header.offsetWidth * 0.019;
        pixelStep = pupils[0].offsetWidth / 12;
        eyeCenters = [];
}
}

measureEyes();
window.addEventListener("resize", measureEyes);

document.addEventListener("mousemove", function (e) {
    pupils.forEach(function (pupil, i) {
        // calculate the distance from the mouse to the center of the eye
        let dx = e.pageX - eyeCenters[i].x;
        let dy = e.pageY - eyeCenters[i].y;
        
        const distance = Math.hypot(dx, dy);
        if (distance > maxMove) {
            dx = (dx / distance) * maxMove;
            dy = (dy / distance) * maxMove;
        }

        // round to nearest pixelStep
        dx = Math.round(dx / pixelStep) * pixelStep;
        dy = Math.round(dy / pixelStep) * pixelStep;
        
        // apply the movement
        pupil.style.setProperty("--dx", dx + "px");
        pupil.style.setProperty("--dy", dy + "px");
    });
});
