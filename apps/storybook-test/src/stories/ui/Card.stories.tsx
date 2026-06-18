import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";

import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@workspace/ui/components/card";
import { Button } from "@workspace/ui/components/button";

const meta = {
	title: "UI/Card",
	component: Card,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => (
		<Card className="w-80">
			<CardHeader>
				<CardTitle>Create project</CardTitle>
				<CardDescription>Deploy your new project in one click.</CardDescription>
			</CardHeader>
			<CardContent>
				<p>Project configuration goes here.</p>
			</CardContent>
			<CardFooter className="justify-end gap-2">
				<Button variant="outline">Cancel</Button>
				<Button>Deploy</Button>
			</CardFooter>
		</Card>
	),
};

// Interaction test: all composed sections render their content.
export const RendersComposition: Story = {
	render: Default.render,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.getByText("Create project")).toBeInTheDocument();
		await expect(
			canvas.getByText("Deploy your new project in one click."),
		).toBeInTheDocument();
		await expect(
			canvas.getByText("Project configuration goes here."),
		).toBeInTheDocument();
		await expect(
			canvas.getByRole("button", { name: "Deploy" }),
		).toBeInTheDocument();
	},
};
