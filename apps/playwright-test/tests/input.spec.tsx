import { test, expect } from "@playwright/experimental-ct-react";
import { Input } from "@workspace/ui/components/input";

test.describe("<Input />", () => {
	test("shows its placeholder", async ({ mount }) => {
		const component = await mount(<Input placeholder="Email" />);
		await expect(component).toHaveAttribute("placeholder", "Email");
	});

	test("updates its value as the user types", async ({ mount }) => {
		const component = await mount(<Input placeholder="Email" />);
		await component.fill("hello@example.com");
		await expect(component).toHaveValue("hello@example.com");
	});

	test("respects the type attribute", async ({ mount }) => {
		const component = await mount(
			<Input type="password" placeholder="Password" />,
		);
		await expect(component).toHaveAttribute("type", "password");
	});

	test("is not editable when disabled", async ({ mount }) => {
		const component = await mount(<Input placeholder="Email" disabled />);
		await expect(component).toBeDisabled();
	});
});
