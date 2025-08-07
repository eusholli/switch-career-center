<script>
  // Placeholder data for demonstration
  const humanWorkers = [
    { id: 1, name: 'Alice Smith', role: 'Project Manager', status: 'Active' },
    { id: 2, name: 'Bob Johnson', role: 'Software Engineer', status: 'Active' },
    { id: 3, name: 'Charlie Brown', role: 'HR Specialist', status: 'On Leave' },
  ];

  const aiWorkers = [
    { id: 101, name: 'AI-Recruiter', role: 'Recruitment AI', status: 'Active', tasksCompleted: 120, accuracy: '95%' },
    { id: 102, name: 'AI-Analyst', role: 'Data Analyst AI', status: 'Active', tasksCompleted: 80, accuracy: '98%' },
    { id: 103, name: 'AI-Support', role: 'Customer Support AI', status: 'Training', tasksCompleted: 10, accuracy: '70%' },
  ];
</script>

<div class="dashboard-container">
  <h1>Hybrid Workforce Dashboard</h1>

  <section class="card-section">
    <h2>Human Workforce</h2>
    <div class="card-grid">
      {#each humanWorkers as worker (worker.id)}
        <div class="card">
          <h3>{worker.name}</h3>
          <p><strong>Role:</strong> {worker.role}</p>
          <p><strong>Status:</strong> {worker.status}</p>
        </div>
      {/each}
    </div>
  </section>

  <section class="card-section">
    <h2>AI Workforce</h2>
    <div class="card-grid">
      {#each aiWorkers as ai (ai.id)}
        <div class="card">
          <h3>{ai.name}</h3>
          <p><strong>Role:</strong> {ai.role}</p>
          <p><strong>Status:</strong> {ai.status}</p>
          <p><strong>Tasks Completed:</strong> {ai.tasksCompleted}</p>
          <p><strong>Accuracy:</strong> {ai.accuracy}</p>
        </div>
      {/each}
    </div>
  </section>
</div>

<style>
  .dashboard-container {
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
    color: var(--color-accent-red);
  }

  .card p {
    font-size: 1rem;
    line-height: 1.5;
    color: var(--color-gray-text);
  }
</style>