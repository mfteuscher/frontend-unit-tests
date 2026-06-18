import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@workspace/ui/components/card";
import { Button } from "@workspace/ui/components/button";

describe("<Card />", () => {
	const Example = () => (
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
	);

	it("renders all composed sections", () => {
		cy.mount(<Example />);
		cy.contains("Create project").should("be.visible");
		cy.contains("Deploy your new project in one click.").should("be.visible");
		cy.contains("Project configuration goes here.").should("be.visible");
		cy.contains("button", "Deploy").should("be.visible");
		cy.contains("button", "Cancel").should("be.visible");
	});
});
