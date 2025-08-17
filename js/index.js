const factParagraph = document.getElementById("fact");
const newFactBtn = document.getElementById("newFactBtn");

factParagraph.innerHTML = "Click button to generate random fact :)";

newFactBtn.addEventListener("click", fetchRandomFactFromAPI);

async function fetchRandomFactFromAPI() {
  const res = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random");
  const data = await res.json();
  const fact = data.text;
  factParagraph.innerHTML = fact;
}
