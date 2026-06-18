import { test, expect } from "@playwright/experimental-ct-react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@workspace/ui/components/dialog";
import { Button } from "@workspace/ui/components/button";

// The dialog content is portaled to the document body, so query via `page`
// rather than the mounted component root. Markup is composed inline from
// imported components (Playwright CT cannot mount a locally-defined component).
test.describe("<Dialog />", () => {
	test("is closed until the trigger is clicked", async ({ mount, page }) => {
		await mount(
			<Dialog>
				<DialogTrigger
					render={<Button variant="outline">Open dialog</Button>}
				/>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Edit profile</DialogTitle>
						<DialogDescription>
							Make changes to your profile here.
						</DialogDescription>
					</DialogHeader>
				</DialogContent>
			</Dialog>,
		);
		await expect(page.getByRole("dialog")).toBeHidden();
	});

	test("opens from the trigger and closes via the close button", async ({
		mount,
		page,
	}) => {
		await mount(
			<Dialog>
				<DialogTrigger
					render={<Button variant="outline">Open dialog</Button>}
				/>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Edit profile</DialogTitle>
						<DialogDescription>
							Make changes to your profile here.
						</DialogDescription>
					</DialogHeader>
				</DialogContent>
			</Dialog>,
		);

		await page.getByRole("button", { name: "Open dialog" }).click();
		await expect(page.getByRole("dialog")).toBeVisible();
		await expect(page.getByText("Edit profile")).toBeVisible();

		await page.getByRole("button", { name: "Close" }).click();
		await expect(page.getByRole("dialog")).toBeHidden();
	});
});
