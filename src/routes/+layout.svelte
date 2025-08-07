<script>
  import Header from '../lib/components/Header.svelte';
  import Footer from '../lib/components/Footer.svelte';
  import '../app.css';

  let { children } = $props();
</script>

<div class="container">
  <Header />
  <main>
    {@render children?.()}
  </main>
  <Footer />
</div>

<style>
  .container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  main {
    flex: 1;
  }
</style>