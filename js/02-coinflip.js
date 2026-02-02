const coinFlip = Math.round(Math.random());
const choice = prompt("Heads or Tails?").trim().toLowerCase();
const choseHeads = choice === "h" || choice === "heads";
const isHeads = coinFlip === 0;

if (isHeads && choseHeads) {
  alert("The flip was heads, you win");
} else if (isHeads && !choseHeads) {
  alert("The flip was heads, you lose");
} else if (!isHeads && choseHeads) {
  alert("The flip was tails, you lose");
} else if (!isHeads && !choseHeads) {
  alert("The flip was tails, you win");
}
