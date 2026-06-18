import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";

import { Badge } from "@workspace/ui/components/badge";

const meta = {
	title: "UI/Badge",
	component: Badge,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
	args: { children: "Badge" },
	argTypes: {
		variant: {
			control: "select",
			options: [
				"default",
				"secondary",
				"destructive",
				"outline",
				"ghost",
				"link",
			],
		},
	},
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Secondary: Story = { args: { variant: "secondary" } };

export const Destructive: Story = { args: { variant: "destructive" } };

export const Outline: Story = { args: { variant: "outline" } };

// Interaction test: the badge renders its text content.
export const RendersText: Story = {
	args: { children: "New" },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.getByText("New")).toBeInTheDocument();
	},
};
