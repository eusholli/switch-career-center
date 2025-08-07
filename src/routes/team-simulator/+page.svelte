<script>
  // Placeholder data for demonstration
  const availableHumans = [
    { id: 1, name: 'Alice Smith', skills: ['Project Management', 'Communication'] },
    { id: 2, name: 'Bob Johnson', skills: ['Software Development', 'Problem Solving'] },
    { id: 3, name: 'Charlie Brown', skills: ['HR', 'Recruitment'] },
    { id: 4, name: 'Diana Prince', skills: ['Data Analysis', 'Reporting'] },
  ];

  const availableAIs = [
    { id: 101, name: 'AI-Recruiter', skills: ['Candidate Sourcing', 'Resume Screening'] },
    { id: 102, name: 'AI-Analyst', skills: ['Data Processing', 'Pattern Recognition'] },
    { id: 103, name: 'AI-Writer', skills: ['Content Generation', 'Copywriting'] },
    { id: 104, name: 'AI-Support', skills: ['Customer Service', 'FAQ Answering'] },
  ];

  let selectedTeam = [];
  let totalSkills = new Set();

  function addToTeam(member) {
    selectedTeam = [...selectedTeam, member];
    member.skills.forEach(skill => totalSkills.add(skill));
    totalSkills = totalSkills; // Trigger reactivity
  }

  function removeFromTeam(memberId) {
    selectedTeam = selectedTeam.filter(member => member.id !== memberId);
    // Recalculate totalSkills to remove skills from removed member if no other team member has it
    totalSkills = new Set();
    selectedTeam.forEach(member => {
      member.skills.forEach(skill => totalSkills.add(skill));
    });
    totalSkills = totalSkills; // Trigger reactivity
  }
</script>

<div class="team-simulator-container">
  <h1>Team Composition Simulator</h1>

  <section class="selection-section">
    <h2>Available Workforce</h2>
    <div class="available-grid">
      <div class="available-list">
        <h3>Humans</h3>
        {#each availableHumans as human (human.id)}
          <div class="member-card">
            <h4>{human.name}</h4>
            <p>{human.skills.join(', ')}</p>
            <button class="small-button" on:click={() => addToTeam(human)}>Add</button>
          </div>
        {/each}
      </div>
      <div class="available-list">
        <h3>AI Agents</h3>
        {#each availableAIs as ai (ai.id)}
          <div class="member-card">
            <h4>{ai.name}</h4>
            <p>{ai.skills.join(', ')}</p>
            <button class="small-button" on:click={() => addToTeam(ai)}>Add</button>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <section class="team-section">
    <h2>Your Selected Team</h2>
    {#if selectedTeam.length === 0}
      <p class="empty-message">Add humans and AI agents to your team to see their combined skills.</p>
    {:else}
      <div class="card-grid">
        {#each selectedTeam as member (member.id)}
          <div class="card">
            <h3>{member.name}</h3>
            <p><strong>Role:</strong> {member.role || 'N/A'}</p>
            <p><strong>Skills:</strong> {member.skills.join(', ')}</p>
            <button class="small-button remove-button" on:click={() => removeFromTeam(member.id)}>Remove</button>
          </div>
        {/each}
      </div>
      <div class="total-skills">
        <h3>Combined Team Skills:</h3>
        <p>{Array.from(totalSkills).join(', ')}</p>
      </div>
    {/if}
  </section>
</div>

<style>
  .team-simulator-container {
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

  .selection-section {
    margin-bottom: 3rem;
    background-color: var(--color-light-background);
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }

  .selection-section h2 {
    font-size: 2rem;
    color: var(--color-dark-blue);
    margin-bottom: 1.5rem;
    text-align: center;
  }

  .available-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }

  .available-list {
    background-color: var(--color-white);
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  }

  .available-list h3 {
    text-align: center;
    margin-bottom: 1rem;
    color: var(--color-primary-blue);
  }

  .member-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.8rem 1rem;
    border: 1px solid #eee;
    border-radius: 5px;
    margin-bottom: 0.5rem;
    background-color: #fff;
  }

  .member-card h4 {
    margin: 0;
    font-size: 1.1rem;
    color: var(--color-gray-text);
  }

  .member-card p {
    margin: 0;
    font-size: 0.9rem;
    color: #777;
  }

  .team-section {
    background-color: var(--color-white);
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }

  .team-section h2 {
    font-size: 2rem;
    color: var(--color-dark-blue);
    margin-bottom: 1.5rem;
    text-align: center;
  }

  .empty-message {
    text-align: center;
    color: #777;
    font-style: italic;
    padding: 2rem;
  }

  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
  }

  .card {
    background-color: var(--color-light-background);
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    text-align: center;
  }

  .card h3 {
    font-size: 1.4rem;
    margin-bottom: 0.5rem;
    color: var(--color-accent-red);
  }

  .card p {
    font-size: 0.95rem;
    color: var(--color-gray-text);
  }

  .total-skills {
    background-color: #e6f0ff;
    padding: 1.5rem;
    border-radius: 8px;
    margin-top: 2rem;
    text-align: center;
  }

  .total-skills h3 {
    color: var(--color-primary-blue);
    margin-bottom: 0.8rem;
  }

  .total-skills p {
    font-size: 1.1rem;
    color: var(--color-gray-text);
  }

  .small-button {
    background-color: var(--color-accent-red);
    color: var(--color-white);
    border: none;
    padding: 0.4rem 0.8rem;
    font-size: 0.8rem;
    border-radius: 15px;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }

  .small-button:hover {
    background-color: #a71019;
  }

  .remove-button {
    background-color: #ccc;
  }

  .remove-button:hover {
    background-color: #999;
  }
</style>