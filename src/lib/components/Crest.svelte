<script lang="ts">
	let { compact = false }: { compact?: boolean } = $props();
</script>

<svg class:compact viewBox="0 0 64 76" role="img" aria-label="Autumn Bronze Institute crest">
	<path d="M32 2 58 12v20c0 19-10.5 32.5-26 42C16.5 64.5 6 51 6 32V12z" fill="#1E3A8A" stroke="#C9A227" stroke-width="3"/>
	<path d="M32 17v32M20 29h24" stroke="#C9A227" stroke-width="5" stroke-linecap="round"/>
	<text x="32" y="67" text-anchor="middle" fill="#fff" font-size="9" font-family="Nunito, sans-serif" font-weight="800">ABI</text>
</svg>

<style>
svg { width: 52px; height: 62px; flex: none; }
svg.compact { width: 38px; height: 46px; }
</style>
