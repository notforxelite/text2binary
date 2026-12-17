const words = document.querySelector("#words")
const result = document.querySelector("#result")
words.addEventListener("input", function(){
	        result.textContent = words.value.split("").map(function(ch){
			                return ch.charCodeAt(0).toString(2).padStart(8, "0");
			        }).join(" ");
});
