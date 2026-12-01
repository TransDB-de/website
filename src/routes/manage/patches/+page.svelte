<script lang="ts">
	import PatchCollection from "../[id]/patches/PatchCollection.svelte";
</script>

<div class="content">
	<PatchCollection />
</div>

<style lang="scss">
	@use "../../../scss/content" as *;
	@use "../../../scss/lengths" as *;
	@use "../../../scss/mixins" as *;

	.content {
		gap: 20px;
	}
</style>
