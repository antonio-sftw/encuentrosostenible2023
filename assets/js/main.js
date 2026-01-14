"use strict";
 
const header = document.getElementById('header');  

window.onload=function() {   
    headerAnimation(); 
};

window.onresize=function() {   
    headerAnimation(); 
}; 

window.onscroll=function() { 
    headerAnimation(); 
}; 
    
function headerAnimation () {
    let scrollTop = window.scrollY;
	
	if ( scrollTop > 100 ) {	    
	    header.classList.add('header-shrink');    	    
	} else {
	    header.classList.remove('header-shrink');
	}
};

/* ===== Smooth scrolling ====== */
/*  Note: You need to include smoothscroll.min.js (smooth scroll behavior polyfill) on the page to cover some browsers */
/* Ref: https://github.com/iamdustan/smoothscroll */

let scrollLinks = document.querySelectorAll('.scrollto');
const pageNavWrapper = document.getElementById('navigation');

scrollLinks.forEach((scrollLink) => {
	scrollLink.addEventListener('click', (e) => {
		e.preventDefault();

		let element = document.querySelector(scrollLink.getAttribute("href"));
		
		const yOffset = 69; //page .header height
		//console.log(yOffset);
		
		const y = element.getBoundingClientRect().top + window.pageYOffset - yOffset;
		
		window.scrollTo({top: y, behavior: 'smooth'});
		
		//Collapse mobile menu after clicking
		if (pageNavWrapper.classList.contains('show')) {
			pageNavWrapper.classList.remove('show');
		}
    });
});

/* ===== Gumshoe SrollSpy ===== */
/* Ref: https://github.com/cferdinandi/gumshoe  */
// Get the sticky header

// Initialize Gumshoe
let spy = new Gumshoe('#navigation a', {
	offset: 69 //page .header heights
});

// Cuenta regresiva
let targetDate = new Date("Dec 11, 2023 09:00:00").getTime();

let days, hours, minutes, seconds;

let countdown =  document.getElementById("countdown-box");
let daysSpan = document.createElement("SPAN");
daysSpan.className = 'days';
countdown.appendChild(daysSpan);
let hoursSpan = document.createElement("SPAN");
hoursSpan.className = 'hours';
countdown.appendChild(hoursSpan);
let minutesSpan = document.createElement("SPAN");
minutesSpan.className = 'minutes';
countdown.appendChild(minutesSpan);
let secondsSpan = document.createElement("SPAN");
secondsSpan.className = 'seconds';
countdown.appendChild(secondsSpan);
// do while
setInterval(function () {
    let currentDate = new Date().getTime();
    let secondsLeft = (targetDate - currentDate) / 1000;
 
    days = parseInt(secondsLeft / 86400);
    secondsLeft = secondsLeft % 86400;
     
    hours = parseInt(secondsLeft / 3600);
    secondsLeft = secondsLeft % 3600;
     
    minutes = parseInt(secondsLeft / 60);
    seconds = parseInt(secondsLeft % 60);

    if(days <= 0 && hours <= 0 && minutes <= 0 && seconds <= 0){
        const registLinks = document.querySelectorAll(".registLinks");
        registLinks.forEach((element) => element.classList.add('hide'));
    }else{
        daysSpan.innerHTML = '<span class="number">' + days + '</span>' + '<span class="unit">Días</span>';
        hoursSpan.innerHTML = '<span class="number">' + hours + '</span>' + '<span class="unit">Horas</span>';
        minutesSpan.innerHTML = '<span class="number">' + minutes + '</span>' + '<span class="unit">Minutos</span>';
        secondsSpan.innerHTML = '<span class="number">' + seconds + '</span>' + '<span class="unit">Segundos</span>';
    } 
}, 1000);