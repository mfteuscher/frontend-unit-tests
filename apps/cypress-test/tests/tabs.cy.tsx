import {
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger,
} from "@workspace/ui/components/tabs";

describe("<Tabs />", () => {
	const Example = () => (
		<Tabs defaultValue="account" className="w-96">
			<TabsList>
				<TabsTrigger value="account">Account</TabsTrigger>
				<TabsTrigger value="password">Password</TabsTrigger>
			</TabsList>
			<TabsContent value="account">Manage your account here.</TabsContent>
			<TabsContent value="password">Change your password here.</TabsContent>
		</Tabs>
	);

	it("shows the default tab's panel", () => {
		cy.mount(<Example />);
		cy.contains("Manage your account here.").should("be.visible");
	});

	it("switches panels when another tab is selected", () => {
		cy.mount(<Example />);
		cy.contains('[role="tab"]', "Password").click();
		cy.contains("Change your password here.").should("be.visible");
		cy.contains('[role="tab"]', "Password").should(
			"have.attr",
			"aria-selected",
			"true",
		);
		cy.contains('[role="tab"]', "Account").should(
			"have.attr",
			"aria-selected",
			"false",
		);
	});
});
