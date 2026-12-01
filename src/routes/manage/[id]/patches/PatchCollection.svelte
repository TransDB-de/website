<script lang="ts">
	import axios from "axios";
	import { browser } from "$app/environment";
	import type { EntryActivity } from "$models/activity.model";
	import type { PaginatedEntryResponse } from "$models/entry.model";
	import { apiRequestHandler } from "$lib/apiRequestHandler";
	import { popupError } from "$components/popup.svelte";
	import { t } from "$lib/localization.svelte";
	import LoadMore from "$components/elements/loadMore.svelte";
	import SubHeading from "$components/typography/SubHeading.svelte";
	import { List, LogsIcon, SquareCheck, SquareDashed, SquareDashedPlus } from "@lucide/svelte";
	import Select from "$components/forms/elements/select.svelte";
	import { flip } from "svelte/animate";
	import { fade } from "svelte/transition";
	import Loader from "$components/elements/loader.svelte";
	import { EEntryPatchStatus, EEntryPatchStatusFilter, type EntryPatch } from "$models/patch.model";
	import TabSelect from "$components/elements/TabSelect.svelte";
	import EntryPatchElement from "$components/EntryPatchElement.svelte";

	interface Props {
		entryId?: string;
	}

	let { entryId }: Props = $props();

	let entryPatches: EntryPatch[] = $state([]);
	let more = $state(false);
	let pageCount = $state(0);
	let loading = $state(true);

	$effect(() => {
		if (!browser) return;
		initialLoad();
	});

	let filter = $state(EEntryPatchStatusFilter.Open);

	function fetchActivities(page: number, status: EEntryPatchStatusFilter) {
		return axios.get<PaginatedEntryResponse<EntryPatch>>("manage/entry-patches", {
			params: { page, entryId, status }
		});
	}

	export async function initialLoad() {
		loading = true;
		const result = await apiRequestHandler(fetchActivities(0, filter));
		result.handleErrors({
			default: (status) => popupError(`${t("errors.failedToLoad")} (${status})`)
		});
		loading = false;

		if (result.success && result.data) {
			entryPatches = result.data.items;
			more = result.data.more;
			pageCount = 0;
		}
	}

	async function loadNextPage() {
		if (!more || loading) return;
		loading = true;
		const nextPage = pageCount + 1;

		const result = await apiRequestHandler(fetchActivities(nextPage, filter));
		loading = false;

		if (result.success && result.data) {
			entryPatches = [...entryPatches, ...result.data.items];
			more = result.data.more;
			pageCount = nextPage;
		}
	}
</script>

<TabSelect
	options={[
		{ value: EEntryPatchStatusFilter.Open, label: "Offen", icon: SquareDashedPlus },
		{ value: EEntryPatchStatusFilter.Finished, label: "Geschlossen", icon: SquareCheck },
		{ value: null, label: "Gesamt", icon: List }
	]}
	bind:value={filter}
/>

<div class="activity-collection">
	{#if entryPatches.length > 0}
		<section>
			{#each entryPatches as patch (patch.id)}
				<EntryPatchElement {patch} showEntry={!entryId} />
			{/each}
		</section>
	{/if}

	{#if more}
		<LoadMore disableInfiniteScroll onclick={loadNextPage} {loading} />
	{/if}

	{#if entryPatches.length === 0 && !loading}
		<p class="empty">Keine Änderungsvorschläge vorhanden</p>
	{/if}

	{#if loading}
		<Loader dark big />
	{/if}
</div>

<style lang="scss">
	.activity-collection {
		display: flex;
		flex-direction: column;
		gap: 12px;

		header {
			display: grid;
			grid-template-columns: 1fr auto;
			padding: 0.4rem 0 0 0;

			&:first-child {
				padding: 0;
			}

			span {
				border-bottom: 2px solid var(--color-edge-light);
				opacity: 0.7;
				font-weight: 500;
				font-size: 0.92rem;
				display: inline-flex;
				align-items: center;
				gap: 0.2rem;
			}
		}

		section {
			display: flex;
			flex-direction: column;
			gap: 12px;
		}
	}
	.empty {
		color: var(--color-edge-dimmed);
		margin: 0;
	}
</style>
