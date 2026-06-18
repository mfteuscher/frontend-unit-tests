import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@workspace/ui/components/accordion";

const meta = {
	title: "UI/Accordion",
	component: Accordion,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
	render: (args) => (
		<Accordion {...args} className="w-96">
			<AccordionItem value="shipping">
				<AccordionTrigger>What are your shipping options?</AccordionTrigger>
				<AccordionContent>
					We offer standard and express shipping.
				</AccordionContent>
			</AccordionItem>
			<AccordionItem value="returns">
				<AccordionTrigger>What is your return policy?</AccordionTrigger>
				<AccordionContent>
					Returns are accepted within 30 days.
				</AccordionContent>
			</AccordionItem>
		</Accordion>
	),
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: { defaultValue: ["shipping"] },
};

// Interaction test: the default-open item shows its content, and clicking a
// collapsed trigger reveals that item's content.
export const ExpandsItem: Story = {
	args: { defaultValue: ["shipping"] },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		// The default-open item's content is visible.
		await expect(
			canvas.getByText("We offer standard and express shipping."),
		).toBeVisible();

		// The second item is collapsed initially, then expands on click.
		const returnsTrigger = canvas.getByRole("button", {
			name: "What is your return policy?",
		});
		await userEvent.click(returnsTrigger);
		await expect(
			await canvas.findByText(
				"Returns are accepted within 30 days.",
				undefined,
				{
					timeout: 5000,
				},
			),
		).toBeVisible();
	},
};
