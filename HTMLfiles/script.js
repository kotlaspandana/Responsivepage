 document.querySelectorAll('.step').forEach(step => {
      step.addEventListener('click', () => {
        const content = step.querySelector('.step-content');
        content.style.display = content.style.display === "block" ? "none" : "block";
      });
    });

    // Show dynamic date
    const today = new Date();
    document.getElementById('today').textContent = today.toDateString();
    document.getElementById('year').textContent = today.getFullYear();

    // Fetch joke from API
    document.getElementById('fetchJoke').addEventListener('click', async () => {
      const response = await fetch("https://official-joke-api.appspot.com/random_joke");
      const data = await response.json();
      document.getElementById('joke').innerHTML = `<b>${data.setup}</b><br>${data.punchline}`;
    });