<script lang="ts">
	import Crest from './Crest.svelte';
	let open = $state(false);
</script>

<header class="navbar">
	<div class="container nav-inner">
		<a class="brand" href="/" aria-label="Autumn Bronze Institute home" onclick={() => open=false}>
			<Crest compact />
			<span><strong>Autumn Bronze</strong><small>Institute</small></span>
		</a>
		<button class="menu-button" aria-expanded={open} aria-controls="nav-drawer" onclick={() => open=!open}>
			<span></span><span></span><span></span>
			<span class="sr-only">Toggle menu</span>
		</button>
		<nav class:open id="nav-drawer" aria-label="Main navigation">
			<a href="/">Home</a>
			<a href="/about">About</a>
			<a href="/admissions">Admissions</a>
			<a href="/portal">Portal</a>
			<a class="portal-btn" href="/portal">Student/Staff Portal</a>
		</nav>
	</div>
</header>

<style>
.navbar { position: sticky; top: 0; z-index: 100; background: rgba(250,248,243,.94); backdrop-filter: blur(14px); border-bottom: 1px solid rgba(30,58,138,.08); }
.nav-inner { height: 82px; display: flex; align-items: center; justify-content: space-between; }
.brand { display: flex; align-items: center; gap: 10px; }
.brand span { display: flex; flex-direction: column; line-height: 1.05; }
.brand strong { font-family: var(--serif); font-size: 1.02rem; }
.brand small { color: var(--darker-gold); text-transform: uppercase; letter-spacing:.18em; font-size:.62rem; margin-top:5px; }
nav { display: flex; align-items:center; gap: 28px; font-weight:800; }
nav a:not(.portal-btn):hover { color: var(--royal-blue); }
.portal-btn { min-height:44px; display:flex; align-items:center; background:var(--gold); color:var(--ink); border-radius:999px; padding:10px 18px; }
.menu-button { display:none; width:44px;height:44px;border:0;background:transparent;padding:10px; }
.menu-button span:not(.sr-only) { display:block;height:2px;background:var(--ink);margin:5px 0; }
.sr-only { position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0; }
@media(max-width:820px) {
.nav-inner {height:72px}
.menu-button {display:block}
nav { position:fixed; top:72px; right:0; width:min(320px,85vw); height:calc(100vh - 72px); background:var(--ivory); flex-direction:column; align-items:stretch; gap:0; padding:24px; transform:translateX(100%); transition:.25s ease; box-shadow:-20px 20px 40px rgba(20,33,61,.12); }
nav.open { transform:translateX(0); }
nav a { padding:14px 10px; min-height:48px; }
.portal-btn { margin-top:12px; justify-content:center; }
}
</style>
