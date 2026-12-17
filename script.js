const words = document.querySelector("#words")
const result = document.querySelector("#result")
words.addEventListener("input", function(){
	result.textContent = words.value;
});
