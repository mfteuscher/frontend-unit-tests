import { test, expect } from "@playwright/experimental-ct-react";
import { Button } from "@workspace/ui/components/button";

test.describe("<Button />", () => {
	test("renders its label", async ({ mount }) => {
		const component = await mount(<Button>Click me</Button>);
		await expect(component).toContainText("Click me");
	});

	test("applies the destructive variant", async ({ mount }) => {
		const component = await mount(
			<Button variant="destructive">Delete</Button>,
		);
		await expect(component).toHaveClass(/text-destructive/);
	});

	test("fires onClick when clicked", async ({ mount }) => {
		let clicks = 0;
		const component = await mount(
			<Button onClick={() => (clicks += 1)}>Submit</Button>,
		);
		await component.click();
		expect(clicks).toBe(1);
	});

	test("does not fire onClick when disabled", async ({ mount }) => {
		let clicks = 0;
		const component = await mount(
			<Button disabled onClick={() => (clicks += 1)}>
				Submit
			</Button>,
		);
		// Force past the `pointer-events: none` applied while disabled.
		await component.click({ force: true });
		expect(clicks).toBe(0);
	});
});
