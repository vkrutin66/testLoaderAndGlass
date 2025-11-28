
$(function() {
	
	
	startLoader();
	setTimeout(stopLoader, 15000);
	
	
});




var interval1, interval2, interval3, interval4, interval5, interval6, interval7, interval8, interval9;

function startLoader() { 
	
		setTimeout(function(){ 
			interval1 = setInterval(startAnimation, 1000, 1); 
		}, 300);
		setTimeout(function(){ 
			interval2 = setInterval(startAnimation, 1000, 2); 
		}, 600);
		setTimeout(function(){ 
			interval3 = setInterval(startAnimation, 1000, 3); 
		}, 700);
		setTimeout(function(){ 
			interval4 = setInterval(startAnimation, 1000, 4); 
		}, 1000);
		setTimeout(function(){ 
			interval5 = setInterval(startAnimation, 1000, 5); 
		}, 1300);
		setTimeout(function(){ 
			interval6 = setInterval(startAnimation, 1000, 6); 
		}, 1600);
		setTimeout(function(){ 
			interval7 = setInterval(startAnimation, 1000, 7); 
		}, 1900);
		setTimeout(function(){ 
			interval8 = setInterval(startAnimation, 1000, 8); 
		}, 2200);
		setTimeout(function(){ 
			interval9 = setInterval(startAnimation, 1000, 9); 
		}, 2500);
	}

function stopLoader() { 
	clearInterval(interval1);
	clearInterval(interval2);
	clearInterval(interval3);
	clearInterval(interval4);
	clearInterval(interval5);
	clearInterval(interval6);
	clearInterval(interval7);
	clearInterval(interval8);
	clearInterval(interval9);
	$(".loader").removeClass("loader_active");
	alert("Loading is over.");
}


function startAnimation(num) { 
	$(".loader" + num).toggleClass("loader_active");
}