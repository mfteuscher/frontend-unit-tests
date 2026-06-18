import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";

import {
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger,
} from "@workspace/ui/components/tabs";

const meta = {
	title: "UI/Tabs",
	component: Tabs,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
	render: (args) => (
		<Tabs {...args} className="w-96">
			<TabsList>
				<TabsTrigger value="account">Account</TabsTrigger>
				<TabsTrigger value="password">Password</TabsTrigger>
			</TabsList>
			<TabsContent value="account">Manage your account here.</TabsContent>
			<TabsContent value="password">Change your password here.</TabsContent>
		</Tabs>
	),
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: { defaultValue: "account" },
};

// Interaction test: clicking a tab swaps the visible panel.
export const SwitchesPanel: Story = {
	args: { defaultValue: "account" },
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByText("Manage your account here.")).toBeVisible();

		await userEvent.click(canvas.getByRole("tab", { name: "Password" }));

		await expect(
			await canvas.findByText("Change your password here.", undefined, {
				timeout: 5000,
			}),
		).toBeVisible();
		// The selected tab is reflected via aria-selected (the inactive panel
		// unmounts after an exit animation, so assert selection, not removal).
		await expect(canvas.getByRole("tab", { name: "Password" })).toHaveAttribute(
			"aria-selected",
			"true",
		);
		await expect(canvas.getByRole("tab", { name: "Account" })).toHaveAttribute(
			"aria-selected",
			"false",
		);
	},
};
