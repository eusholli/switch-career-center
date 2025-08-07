<script>
  // No script needed for this component now that logo is directly referenced
</script>

<header>
  <nav>
    <a href="/">
      <img src="/logo.svg" alt="Switch Career Center">
    </a>
    <ul>
      <li><a href="/dashboard">Dashboard</a></li>
      <li><a href="/ai-training">AI Training</a></li>
      <li><a href="/human-skills">Human Skills</a></li>
      <li><a href="/team-simulator">Team Simulator</a></li>
      <li><a href="/">Job Analysis</a></li>
    </ul>
  </nav>
</header>

<style>
  header {
    background-color: var(--color-dark-blue);
    padding: 1rem 2rem;
  }

  nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
  }

  nav img {
    height: 40px;
  }

  nav ul {
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  nav ul li {
    margin-left: 2rem;
  }

  nav ul li a {
    color: white;
    text-decoration: none;
    font-weight: bold;
  }
</style>