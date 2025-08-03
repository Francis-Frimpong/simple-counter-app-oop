console.log("Active");

class Counter {
  constructor(displayElement) {
    this.count = 0;
    this.displayElement = displayElement;
  }

  increment() {
    this.count++;
    this.updateDisplay();
  }

  decrement() {
    if (this.count <= 0) {
      this.count = 0;
      this.updateDisplay();
    } else {
      this.count--;
      this.updateDisplay();
    }
  }

  reset() {
    this.count = 0;
    this.updateDisplay();
  }

  updateDisplay() {
    this.displayElement.textContent = this.count;
  }
}

const count = document.getElementById("count");
const counter = new Counter(count);

const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");

increase.addEventListener("click", () => counter.increment());
decrease.addEventListener("click", () => counter.decrement());
reset.addEventListener("click", () => counter.reset());
