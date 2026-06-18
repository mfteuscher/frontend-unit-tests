import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";

import { Input } from "@workspace/ui/components/input";

const meta = {
	title: "UI/Input",
	component: Input,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
	args: { placeholder: "Email" },
	render: (args) => <Input {...args} className="w-64" />,
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = { args: { disabled: true } };

export const Password: Story = {
	args: { type: "password", placeholder: "Password" },
};

// Interaction test: typing updates the input value.
export const TypingUpdatesValue: Story = {
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByPlaceholderText<HTMLInputElement>("Email");
		await userEvent.type(input, "hello@example.com");
		await expect(input).toHaveValue("hello@example.com");
	},
};

// Interaction test: a disabled input cannot be typed into.
export const DisabledBlocksTyping: Story = {
	args: { disabled: true },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByPlaceholderText<HTMLInputElement>("Email");
		await expect(input).toBeDisabled();
		await userEvent.type(input, "nope");
		await expect(input).toHaveValue("");
	},
};
