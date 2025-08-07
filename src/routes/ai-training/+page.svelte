<script>
  // Placeholder data for demonstration
  const aiSkills = [
    { id: 1, name: 'Advanced Sentiment Analysis', description: 'Analyze and interpret emotional tone in text.', status: 'Available' },
    { id: 2, name: 'Sales Forecasting', description: 'Predict future sales trends based on historical data.', status: 'Available' },
    { id: 3, name: 'Code Refactoring', description: 'Improve code structure without changing external behavior.', status: 'In Development' },
    { id: 4, name: 'Customer Support Automation', description: 'Automate responses to common customer queries.', status: 'Available' },
  ];

  const trainingSessions = [
    { id: 101, aiName: 'AI-Recruiter', skill: 'Advanced Sentiment Analysis', status: 'Completed', progress: '100%' },
    { id: 102, aiName: 'AI-Support', skill: 'Customer Support Automation', status: 'In Progress', progress: '60%' },
  ];
</script>

<div class="ai-training-container">
  <h1>AI Training & Development Hub</h1>

  <section class="card-section">
    <h2>Available AI Skills</h2>
    <div class="card-grid">
      {#each aiSkills as skill (skill.id)}
        <div class="card">
          <h3>{skill.name}</h3>
          <p>{skill.description}</p>
          <p><strong>Status:</strong> {skill.status}</p>
          <button class="small-button">Train AI</button>
        </div>
      {/each}
    </div>
  </section>

  <section class="card-section">
    <h2>Active Training Sessions</h2>
    <div class="card-grid">
      {#each trainingSessions as session (session.id)}
        <div class="card">
          <h3>{session.aiName} - {session.skill}</h3>
          <p><strong>Status:</strong> {session.status}</p>
          <p><strong>Progress:</strong> {session.progress}</p>
          <button class="small-button">View Details</button>
        </div>
      {/each}
    </div>
  </section>
</div>

<style>
  .ai-training-container {
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  h1 {
    text-align: center;
    font-size: 3rem;
    margin-bottom: 2rem;
    color: var(--color-dark-blue);
  }

  .card-section {
    margin-bottom: 3rem;
  }

  .card-section h2 {
    font-size: 2rem;
    color: var(--color-dark-blue);
    margin-bottom: 1.5rem;
    text-align: center;
  }

  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }

  .card {
    background-color: var(--color-white);
    padding: 1.5rem;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }

  .card h3 {
    font-size: 1.5rem;
    margin-bottom: 0.8rem;
    color: var(--color-primary-blue);
  }

  .card p {
    font-size: 1rem;
    line-height: 1.5;
    color: var(--color-gray-text);
  }

  .small-button {
    background-color: var(--color-accent-red);
    color: var(--color-white);
    border: none;
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
    border-radius: 20px;
    cursor: pointer;
    margin-top: 1rem;
    transition: background-color 0.3s ease;
  }

  .small-button:hover {
    background-color: #a71019;
  }
</style>