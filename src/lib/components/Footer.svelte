<script lang="ts">
	import Crest from './Crest.svelte';
</script>

<footer>
	<div class="container footer-grid">
		<div class="brand-block">
			<Crest />
			<h3>Autumn Bronze Institute</h3>
			<p>Educating women of faith, courage and purpose.</p>
		</div>
		<div><h4>Explore</h4><a href="/">Home</a><a href="/about">About Us</a><a href="/admissions">Admissions</a><a href="/portal">Portal</a></div>
		<div><h4>Contact</h4><p>14 Faith Avenue<br/>Bronze Gardens, Abuja</p><p>+234 (0) 800 555 0142<br/>hello@autumnbronze.edu</p></div>
		<div><h4>School Hours</h4><p>Monday–Friday<br/>7:30am – 3:30pm</p><p>Office: 8:00am – 4:00pm</p></div>
	</div>
	<div class="container footer-bottom"><em>“Let her works praise her at the gates.”</em><small>© 2026 Autumn Bronze Institute</small></div>
</footer>

<style>
footer { background:var(--deep-green); color:var(--cream); padding:70px 0 24px; }
.footer-grid {display:grid;grid-template-columns:1.5fr 1fr 1.2fr 1fr;gap:48px}
.brand-block h3 {color:var(--white);margin:14px 0 4px}
.brand-block p {max-width:250px;color:#dce6de}
h4 {color:var(--gold);text-transform:uppercase;letter-spacing:.12em;font-size:.78rem}
.footer-grid div:not(.brand-block) a,.footer-grid div:not(.brand-block) p {display:block;margin:8px 0;color:#e8efe9}
.footer-bottom {border-top:1px solid rgba(201,162,39,.35);margin-top:50px;padding-top:20px;display:flex;justify-content:space-between;gap:20px}
.footer-bottom em {color:var(--gold);font-family:var(--serif)}
@media(max-width:820px){.footer-grid{grid-template-columns:1fr 1fr}.footer-bottom{flex-direction:column}}
@media(max-width:480px){.footer-grid{grid-template-columns:1fr}.footer-bottom{text-align:center}}
</style>
