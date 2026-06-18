import { test, expect } from "@playwright/experimental-ct-react";
import { Checkbox } from "@workspace/ui/components/checkbox";

test.describe("<Checkbox />", () => {
	test("toggles checked state on click", async ({ mount }) => {
		const component = await mount(<Checkbox aria-label="Accept terms" />);
		const checkbox = component.getByRole("checkbox");
		await expect(checkbox).toHaveAttribute("aria-checked", "false");
		await checkbox.click();
		await expect(checkbox).toHaveAttribute("aria-checked", "true");
		await checkbox.click();
		await expect(checkbox).toHaveAttribute("aria-checked", "false");
	});

	test("reflects defaultChecked", async ({ mount }) => {
		const component = await mount(
			<Checkbox aria-label="Accept terms" defaultChecked />,
		);
		await expect(component.getByRole("checkbox")).toHaveAttribute(
			"aria-checked",
			"true",
		);
	});

	test("does not toggle when disabled", async ({ mount }) => {
		const component = await mount(
			<Checkbox aria-label="Accept terms" disabled />,
		);
		const checkbox = component.getByRole("checkbox");
		await checkbox.click({ force: true });
		await expect(checkbox).toHaveAttribute("aria-checked", "false");
	});
});
