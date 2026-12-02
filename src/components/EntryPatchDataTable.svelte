<script lang="ts">
	import type { Entry } from "$models/entry.model";
	import type { EntryPatch, EntryPatchDetailResponse } from "$models/patch.model";
	import EntryPatchDataChangeset from "./patch/EntryPatchDataChangeset.svelte";
	import Checkbox from "./forms/elements/checkbox.svelte";
	import DividerRow from "./elements/DividerRow.svelte";
	interface Props {
		entry: Entry;
		patch: EntryPatch;
	}

	const { entry, patch }: Props = $props();
</script>

<article>
	<EntryPatchDataChangeset label="Name" field={patch.patch!.name} current={entry.name} />
	<EntryPatchDataChangeset label={["Adresse", "Stadt"]} field={patch.patch!.name} />
</article>

<style lang="scss">
	@use "../scss/shadows" as *;

	article {
		background-color: var(--color-background-bright);
		box-shadow: $surface-shadow-soft;
		border-radius: 4px;
		padding: 8px 10px;
		display: flex;
		flex-direction: column;
	}
</style>
