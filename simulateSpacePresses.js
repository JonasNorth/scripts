function simulateSpacePresses(times, minDelay = 100, maxDelay = 500) {
  let count = 0;

  function pressSpace() {
    if (count >= times) {
      console.log(`✅ Simulated ${times} space presses.`);
      return;
    }

    const eventOptions = {
      key: " ",
      code: "Space",
      keyCode: 32,
      which: 32,
      bubbles: true,
      cancelable: true
    };

    const target = document.activeElement;

    // Dispatch keydown and keyup to simulate press
    target.dispatchEvent(new KeyboardEvent("keydown", eventOptions));
    target.dispatchEvent(new KeyboardEvent("keyup", eventOptions));

    count++;
    const delay = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
    setTimeout(pressSpace, delay);
  }

  pressSpace();
}
