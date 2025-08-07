<script>
  let fileName = '';

  function handleFileChange(event) {
    const file = event.target.files[0];
    if (file) {
      fileName = file.name;
    }
  }
</script>

<div class="hero">
  <h1>The Future of Work is Here</h1>
  <p>Harness the power of AI and human collaboration to build your hybrid workforce.</p>
  <a href="#analyze" class="cta-button">Analyze a Job Description</a>
</div>

<section id="how-it-works">
  <h2>How It Works</h2>
  <div class="steps">
    <div class="step">
      <div class="step-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 8.25H7.5a2.25 2.25 0 00-2.25 2.25v9a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25H15m0-3.05a2.25 2.25 0 00-2.25-2.25H11.25a2.25 2.25 0 00-2.25 2.25v3.05s0 0 0 0H15M3 16.5v-1.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 15v1.5m-18 0h18M12 6.75h.008v.008H12V6.75z" /></svg>
      </div>
      <h3>1. Upload Your Job Description</h3>
      <p>Upload your existing job description file.</p>
    </div>
    <div class="step">
      <div class="step-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>
      </div>
      <h3>2. AI-Powered Analysis</h3>
      <p>Our AI analyzes the tasks and responsibilities to identify opportunities for AI augmentation.</p>
    </div>
    <div class="step">
      <div class="step-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
      </div>
      <h3>3. Hybrid Job Creation</h3>
      <p>We split the role into two distinct job descriptions: one for a human expert and one for an AI specialist.</p>
    </div>
    <div class="step">
      <div class="step-icon">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
      </div>
      <h3>4. AI Resume Generation</h3>
      <p>Receive a custom-generated resume for the AI role, complete with a detailed life history and skillset.</p>
    </div>
  </div>
</section>

<section id="analyze">
  <h2>Analyze Your Job Description</h2>
  <div class="analyze-container">
    <div class="file-upload-wrapper">
      <input type="file" id="file-upload" on:change={handleFileChange} accept=".txt,.pdf,.doc,.docx" />
      <label for="file-upload">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 16.5V9.75m0 0l-3 3m3-3l3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" /></svg>
        <span>{fileName || 'Choose a file'}</span>
      </label>
    </div>
    <button>Analyze</button>
  </div>
</section>

<style>
  .hero {
    text-align: center;
    padding: 3rem 2rem;
    background-color: var(--color-primary-blue); /* Using the primary blue */
    color: var(--color-white);
  }

  .hero h1 {
    font-size: 3.5rem;
    margin-bottom: 1rem;
    font-weight: 700;
  }

  .hero p {
    font-size: 1.25rem;
    margin-bottom: 2.5rem;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
  }

  .cta-button {
    background-color: var(--color-accent-red);
    color: var(--color-white);
    border: none;
    padding: 1rem 2.5rem;
    font-size: 1.2rem;
    border-radius: 50px;
    cursor: pointer;
    text-decoration: none;
    font-weight: bold;
    transition: background-color 0.3s ease;
  }

  .cta-button:hover {
    background-color: #a71019; /* Darker red */
  }

  #how-it-works, #analyze {
    padding: 3rem 2rem;
  }

  #how-it-works {
    background-color: var(--color-light-background);
  }

  h2 {
    text-align: center;
    font-size: 2.8rem;
    margin-bottom: 3rem;
    color: var(--color-dark-blue);
  }

  .steps {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .step {
    background-color: var(--color-white);
    padding: 2.5rem;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    text-align: center;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .step:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }

  .step-icon {
    margin-bottom: 1.5rem;
  }

  .step-icon svg {
    width: 50px;
    height: 50px;
    color: var(--color-primary-blue);
  }

  h3 {
    font-size: 1.6rem;
    margin-bottom: 1rem;
    color: var(--color-gray-text);
  }

  #analyze {
    background-color: var(--color-white);
  }

  .analyze-container {
    max-width: 800px;
    margin: 0 auto;
    text-align: center;
  }

  .file-upload-wrapper {
    position: relative;
    margin-bottom: 1.5rem;
  }

  #file-upload {
    display: none;
  }

  label[for="file-upload"] {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    border: 2px dashed #ccc;
    border-radius: 8px;
    cursor: pointer;
    transition: border-color 0.3s ease;
  }

  label[for="file-upload"]:hover {
    border-color: var(--color-primary-blue);
  }

  label[for="file-upload"] svg {
    width: 30px;
    height: 30px;
    margin-right: 1rem;
    color: #666;
  }

  label[for="file-upload"] span {
    font-size: 1.1rem;
    color: #666;
  }

  button {
    background-color: var(--color-accent-red);
    color: var(--color-white);
    border: none;
    padding: 1rem 3rem;
    font-size: 1.2rem;
    border-radius: 50px;
    cursor: pointer;
    display: block;
    margin: 0 auto;
    font-weight: bold;
    transition: background-color 0.3s ease;
  }

  button:hover {
    background-color: #a71019; /* Darker red */
  }
</style>