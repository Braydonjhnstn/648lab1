const first = parseInt(prompt('Enter first integer:'), 10);
const second = parseInt(prompt('Enter second integer:'), 10);

let result;
if (first > second) {
  result = first;
} else if (second > first) {
  result = second;
} else {
  result = 'Numbers equal';
}


document.addEventListener('DOMContentLoaded', function () {
  document.body.innerHTML = '<p>' + result + '</p>';
});
