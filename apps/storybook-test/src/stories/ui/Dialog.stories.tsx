import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@workspace/ui/components/dialog";
import { Button } from "@workspace/ui/components/button";

const meta = {
	title: "UI/Dialog",
	component: Dialog,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
	render: (args) => (
		<Dialog {...args}>
			<DialogTrigger render={<Button variant="outline">Open dialog</Button>} />
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Edit profile</DialogTitle>
					<DialogDescription>
						Make changes to your profile here.
					</DialogDescription>
				</DialogHeader>
			</DialogContent>
		</Dialog>
	),
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// Interaction test: the dialog opens from the trigger and closes via the
// close button. Content is portaled to the body, so query via `screen`.
export const OpensAndCloses: Story = {
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		// Closed initially.
		await expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

		// Open it (allow extra time: enter animation + portal, and the suite may
		// run alongside other browser test projects).
		await userEvent.click(canvas.getByRole("button", { name: "Open dialog" }));
		await expect(
			await screen.findByRole("dialog", {}, { timeout: 5000 }),
		).toBeVisible();
		await expect(screen.getByText("Edit profile")).toBeVisible();

		// Close it via the close button (the dialog unmounts after its exit
		// animation, so wait for removal).
		await userEvent.click(screen.getByRole("button", { name: "Close" }));
		await waitFor(
			() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
			{
				timeout: 5000,
			},
		);
	},
};
