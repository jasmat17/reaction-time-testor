document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("magicButton");
  const message = document.getElementById("message");

  let startTime = 0;
  let timeout = null;
  let waiting = false;
  let timerInterval = null;

  button.addEventListener("click", () => {
    // Start phase
    if (!waiting && button.textContent === "Start") {
      waiting = true;
      message.textContent = "Wait for green...";
      button.textContent = "Wait...";
      button.style.backgroundColor = "#444"; // gray while waiting

      const delay = Math.random() * 3000 + 1000; // 1–4 seconds
      timeout = setTimeout(() => {
        button.classList.add("ready");
        button.textContent = "CLICK!";
        button.style.backgroundColor = "#5fff20"; // green
        startTime = Date.now();

        // Start the live timer display
        timerInterval = setInterval(() => {
          const elapsed = (Date.now() - startTime) / 1000;
          message.textContent = `Time: ${elapsed.toFixed(3)}s`;
        }, 10);
      }, delay);
    }

    // Reaction phase
    else if (button.classList.contains("ready")) {
      const reaction = (Date.now() - startTime) / 1000;
      clearInterval(timerInterval);
      message.textContent = `Your reaction time: ${reaction.toFixed(3)}s`;
      button.textContent = "Start";
      button.classList.remove("ready");
      waiting = false;
      button.style.backgroundColor = "#444"; // reset color
    }

    // Clicked too early
    else if (waiting) {
      clearTimeout(timeout);
      clearInterval(timerInterval);
      message.textContent = "Too soon! Wait for green.";
      button.textContent = "Start";
      waiting = false;
      button.style.backgroundColor = "#444";
    }
  });
});
