<script lang="ts">
	import { onMount } from "svelte";
	import type { PageProps } from "./$types";
	import type { EntryPatchDetailResponse } from "$models/patch.model";
	import axios from "axios";
	import { apiRequestHandler } from "$lib/apiRequestHandler";
	import { popupError } from "$components/popup.svelte";
	import { t } from "$lib/localization.svelte";
	import PrimaryHeading from "$components/typography/PrimaryHeading.svelte";
	import SecondaryHeading from "$components/typography/SecondaryHeading.svelte";
	import EntryPatchElement from "$components/EntryPatchElement.svelte";
	import InfoWarning from "$components/typography/InfoWarning.svelte";
	import Loader from "$components/elements/loader.svelte";

	let { params }: PageProps = $props();

	let patchResponse = $state<EntryPatchDetailResponse | null>(null);

	let loading = $state(true);

	onMount(async () => {
		const result = await apiRequestHandler(
			axios.get<EntryPatchDetailResponse>("manage/entry-patches/" + params.patchId)
		);

		result.handleErrors({
			404: () => popupError(t("errors.entryNotFound")),
			default: () => popupError(`${t("errors.unknown")}`)
		});

		if (result.success && result.data) {
			patchResponse = result.data;

			loading = false;
			return;
		}
	});
</script>

<svelte:head>
	<title>Trans*DB</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="content">
	{#if !loading && patchResponse}
		<PrimaryHeading underline>Änderungsvorschlag</PrimaryHeading>

		<EntryPatchElement patch={patchResponse.patch!} showFullText />

		<SecondaryHeading underline>Datenvergleich</SecondaryHeading>

		<!--<ProposalDiff
			proposal={proposalResponse.proposal}
			entry={proposalResponse.currentEntry}
			rebased={proposalResponse.rebasedProposal}
		/>

		{#if proposalResponse.proposal.status === EEntryChangeProposalStatus.Open}
			<SecondaryHeading underline>Aktionen</SecondaryHeading>

			<Checkbox single bind:checked={useRebase}>
				Aktuellen Änderungsvorschlag (Rebase) verwenden
			</Checkbox>

			{#if !useRebase}
				<InfoWarning>
					Das anwenden des urspünglichen Änderungsvorschlags kann unbeabsichtigt Daten überschreiben
					und zurücksetzten. Diese Option sollte in der Regel nie benutzt werden müssen!
				</InfoWarning>
			{/if}

			<section>
				<Button light color="edge-success" onclick={() => changeStatus(true)}>
					<Check />
					Annehmen
				</Button>
				<Button light color="edge-warn" onclick={() => changeStatus(false)}>
					<X />
					Ablehnen
				</Button>

				<Button light color="edge-error" onclick={deleteProposal}>
					<Trash />
					Löschen
				</Button>
			</section>
		{/if}-->
	{:else if !loading}
		<InfoWarning>Vorschlag konnte nicht geladen werden</InfoWarning>
	{:else}
		<Loader class="single-entry-view-loader" dark big />
	{/if}
</div>

<style lang="scss">
	@use "../../../../../scss/content" as *;
	@use "../../../../../scss/lengths" as *;
	@use "../../../../../scss/mixins" as *;

	.content {
		gap: 20px;
	}

	section {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
</style>
