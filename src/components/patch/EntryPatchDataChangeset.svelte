<script lang="ts" generics="T">
	import type { FieldPatch } from "$models/patch.model";
	import Checkbox from "../forms/elements/checkbox.svelte";

	interface Props {
		label: string | string[];
		field: FieldPatch<T> | null;
		current?: T;
	}

	const props: Props = $props();
</script>

{#if props.field}
	<section>
		<header>
			<Checkbox bind:checked={props.field.patchAccepted} single />
			<h4>
				{#if Array.isArray(props.label)}
					{#each props.label as label, i}
						<span>{label}</span>
						{#if i < props.label.length - 1}
							<b>/</b>
						{/if}
					{/each}
				{:else}
					{props.label}
				{/if}
			</h4>
		</header>

		<p>
			{#if props.field.originalValue !== props.current}
				<del
					class="original-deviation"
					title="Ursprünglicher, aber veralteter Originalwert aus dem Vorschlag"
				>
					{props.field.originalValue}
				</del>
			{/if}
			<del title="Aktueller Wert, der überschrieben wird">
				{props.field.originalValue}
			</del>
			<ins title="Neuer Wert für dieses Feld">
				{props.field.newValue}
			</ins>
		</p>
	</section>
{/if}

<style lang="scss">
	@use "../../scss/colors" as *;
	@use "../../scss/shadows" as *;
	@use "../../scss/mixins" as *;

	section {
		display: flex;
		flex-direction: column;
		gap: 10px;

		border-bottom: 2px dotted var(--color-edge-faded);
		padding: 10px 0;

		&:last-of-type {
			border: none;
			padding-bottom: 0;
		}

		&:first-of-type {
			padding-top: 0;
		}

		header {
			display: flex;

			align-items: center;
			gap: 5px;

			h4 {
				font-size: 1.1rem;
				display: flex;
				gap: 5px;
				margin: 0;
				font-family: inherit;

				b {
					color: var(--color-edge-faded);
				}
			}
		}

		p {
			display: flex;
			gap: 10px;
			margin: 0;
			flex: 1;
			flex-wrap: wrap;
		}

		del,
		ins {
			font-weight: 500;
			text-decoration: none;
			position: relative;
			border-radius: 4px;
			display: flex;
			align-items: center;
			gap: 5px;
			padding: 2px 7px 2px 1.5rem;

			&:before {
				display: flex;
				align-items: center;
				position: absolute;
				left: 0;
				top: 0;
				bottom: 0;
				height: 100%;
				padding: 0px 6px;
				font-weight: 700;
				border-radius: 4px 0 0 4px;
			}
		}

		del {
			background-color: color-mix(in srgb, var(--color-special-error), 60% transparent);
			color: var(--color-edge-error);

			&:before {
				content: "-";
				background-color: var(--color-special-error);
			}

			&.original-deviation {
				color: var(--color-edge-warn);
				background-color: color-mix(in srgb, var(--color-special-warn), 70% transparent);

				&::before {
					content: "~";
					background-color: var(--color-special-warn);
				}
			}
		}

		ins {
			background-color: color-mix(in srgb, var(--color-special-highlight), 50% transparent);
			color: var(--color-edge-success);

			&:before {
				content: "-";
				background-color: var(--color-special-highlight);
			}
		}
	}
</style>
