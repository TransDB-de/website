<script lang="ts">
	import type { PageProps } from "./$types";
	import { t } from "$lib/localization.svelte";
	import PrimaryHeading from "$components/typography/PrimaryHeading.svelte";
	import DisplayEntry from "$components/entry/DisplayEntry.svelte";
	import type { Entry } from "$models/entry.model";
	import ReportForm from "$components/forms/reportForm.svelte";

	let { params }: PageProps = $props();

	var entry: Entry | null = $state(null);

	function loaded(e: Entry) {
		entry = e;
	}
</script>

<svelte:head>
	<title>{t("report.title")}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="content">
	<PrimaryHeading underline>{t("reportForm.heading")}</PrimaryHeading>

	<DisplayEntry id={params.id} {loaded} />

	<ReportForm entryId={params.id} />
</div>

<style lang="scss">
	@use "../../../../scss/content" as *;

	.content {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
</style>
