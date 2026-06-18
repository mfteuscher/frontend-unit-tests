import { test, expect } from "@playwright/experimental-ct-react";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@workspace/ui/components/card";
import { Button } from "@workspace/ui/components/button";

test.describe("<Card />", () => {
	test("renders all composed sections", async ({ mount }) => {
		// Compose imported components inline — Playwright CT cannot mount a
		// component that is defined locally in the test file.
		const component = await mount(
			<Card className="w-80">
				<CardHeader>
					<CardTitle>Create project</CardTitle>
					<CardDescription>
						Deploy your new project in one click.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<p>Project configuration goes here.</p>
				</CardContent>
				<CardFooter className="justify-end gap-2">
					<Button variant="outline">Cancel</Button>
					<Button>Deploy</Button>
				</CardFooter>
			</Card>,
		);

		await expect(component.getByText("Create project")).toBeVisible();
		await expect(
			component.getByText("Deploy your new project in one click."),
		).toBeVisible();
		await expect(
			component.getByText("Project configuration goes here."),
		).toBeVisible();
		await expect(
			component.getByRole("button", { name: "Deploy" }),
		).toBeVisible();
		await expect(
			component.getByRole("button", { name: "Cancel" }),
		).toBeVisible();
	});
});
