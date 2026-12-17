const words = document.querySelector("#words")
const result = document.querySelector("#result")
const copy = document.querySelector("#copy")

words.addEventListener("input", function(){
	        result.textContent = words.value.split("").map(function(ch){
			                return ch.charCodeAt(0).toString(2).padStart(8, "0");
			        }).join(" ");
});

copy.addEventListener("click", function(){
	        navigator.clipboard.writeText(result.textContent);
	        copy.textContent = "copied!";
	        setTimeout(function(){
			                copy.textContent = "copy";
			        }, 1500);
});
