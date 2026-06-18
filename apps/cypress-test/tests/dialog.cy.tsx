import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@workspace/ui/components/dialog";
import { Button } from "@workspace/ui/components/button";

describe("<Dialog />", () => {
	const Example = () => (
		<Dialog>
			<DialogTrigger render={<Button variant="outline">Open dialog</Button>} />
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Edit profile</DialogTitle>
					<DialogDescription>
						Make changes to your profile here.
					</DialogDescription>
				</DialogHeader>
			</DialogContent>
		</Dialog>
	);

	it("is closed until the trigger is clicked", () => {
		cy.mount(<Example />);
		cy.get('[role="dialog"]').should("not.exist");
	});

	it("opens from the trigger and closes via the close button", () => {
		cy.mount(<Example />);
		cy.contains("button", "Open dialog").click();
		cy.get('[role="dialog"]').should("be.visible");
		cy.contains("Edit profile").should("be.visible");

		cy.contains("button", "Close").click();
		cy.get('[role="dialog"]').should("not.exist");
	});
});
