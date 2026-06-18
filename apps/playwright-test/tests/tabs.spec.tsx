import { test, expect } from "@playwright/experimental-ct-react";
import {
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger,
} from "@workspace/ui/components/tabs";

// Markup is composed inline from imported components (Playwright CT cannot
// mount a component defined locally in the test file).
test.describe("<Tabs />", () => {
	test("shows the default tab's panel", async ({ mount }) => {
		const component = await mount(
			<Tabs defaultValue="account" className="w-96">
				<TabsList>
					<TabsTrigger value="account">Account</TabsTrigger>
					<TabsTrigger value="password">Password</TabsTrigger>
				</TabsList>
				<TabsContent value="account">Manage your account here.</TabsContent>
				<TabsContent value="password">Change your password here.</TabsContent>
			</Tabs>,
		);
		await expect(
			component.getByText("Manage your account here."),
		).toBeVisible();
	});

	test("switches panels when another tab is selected", async ({ mount }) => {
		const component = await mount(
			<Tabs defaultValue="account" className="w-96">
				<TabsList>
					<TabsTrigger value="account">Account</TabsTrigger>
					<TabsTrigger value="password">Password</TabsTrigger>
				</TabsList>
				<TabsContent value="account">Manage your account here.</TabsContent>
				<TabsContent value="password">Change your password here.</TabsContent>
			</Tabs>,
		);
		await component.getByRole("tab", { name: "Password" }).click();
		await expect(
			component.getByText("Change your password here."),
		).toBeVisible();
		await expect(
			component.getByRole("tab", { name: "Password" }),
		).toHaveAttribute("aria-selected", "true");
		await expect(
			component.getByRole("tab", { name: "Account" }),
		).toHaveAttribute("aria-selected", "false");
	});
});
