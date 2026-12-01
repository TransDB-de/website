<script lang="ts">
	import type { Snippet } from "svelte";

	interface Props {
		value?: string;
		group?: string;
		children?: Snippet;
		[key: string]: unknown;
	}

	let { value = "", group = $bindable(""), children, ...rest }: Props = $props();

	function onChange(event: Event) {
		const target = event.target as HTMLInputElement;
		const { value: val, checked } = target;
		if (checked) {
			group = val;
		}
	}
</script>

<label {...rest}>
	<input type="radio" bind:value checked={group === value} onchange={onChange} />
	{#if children}{@render children()}{/if}
</label>

<style lang="scss">
	@use "../../../scss/shadows" as *;
	@use "../../../scss/input" as *;
	@use "../../../scss/mixins" as *;

	label {
		position: relative;
		display: flex;
		align-items: center;
		cursor: pointer;

		padding: 4px 8px;

		gap: 5px;

		font-weight: 300;
		color: var(--color-edge);

		transition:
			0.2s ease background-color,
			0.2s ease font-weight,
			0.2s ease color;

		&:hover {
			background-color: var(--color-surface-bright);
			color: var(--color-edge);
		}

		border-radius: 4px;

		&:has(input:checked) {
			color: var(--color-edge-highlight);
			font-weight: 600;
			background-color: var(--color-surface-bright);

			&::before {
				opacity: 1 !important;
				border-color: var(--color-surface-highlight);
				height: calc(100% - 5px);
			}
		}

		position: relative;
		justify-content: flex-start;

		&:before {
			position: absolute;
			display: inline-block;
			width: 0;
			height: calc(100% - 12px);
			left: -7px;
			border-radius: 32px;
			border: 2px solid var(--color-rim);
			content: "";
			opacity: 1;

			transition:
				0.2s ease height,
				0.2s ease opacity;
		}
	}

	input {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
		pointer-events: none;
	}
</style>
