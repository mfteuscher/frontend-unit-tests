import { test, expect } from "@playwright/experimental-ct-react";
import { Badge } from "@workspace/ui/components/badge";

test.describe("<Badge />", () => {
	test("renders its text", async ({ mount }) => {
		const component = await mount(<Badge>New</Badge>);
		await expect(component).toContainText("New");
	});

	test("applies the secondary variant", async ({ mount }) => {
		const component = await mount(<Badge variant="secondary">Beta</Badge>);
		await expect(component).toHaveClass(/bg-secondary/);
	});

	test("applies the destructive variant", async ({ mount }) => {
		const component = await mount(<Badge variant="destructive">Error</Badge>);
		await expect(component).toHaveClass(/text-destructive/);
	});
});
