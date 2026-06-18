import { Button } from "@workspace/ui/components/button";

describe("<Button />", () => {
	it("renders its label", () => {
		cy.mount(<Button>Click me</Button>);
		cy.contains("button", "Click me").should("be.visible");
	});

	it("applies the destructive variant", () => {
		cy.mount(<Button variant="destructive">Delete</Button>);
		cy.contains("button", "Delete").should("have.class", "text-destructive");
	});

	it("fires onClick when clicked", () => {
		const onClick = cy.stub().as("onClick");
		cy.mount(<Button onClick={onClick}>Submit</Button>);
		cy.contains("button", "Submit").click();
		cy.get("@onClick").should("have.been.calledOnce");
	});

	it("does not fire onClick when disabled", () => {
		const onClick = cy.stub().as("onClick");
		cy.mount(
			<Button disabled onClick={onClick}>
				Submit
			</Button>,
		);
		// Force past the `pointer-events: none` applied while disabled.
		cy.contains("button", "Submit").click({ force: true });
		cy.get("@onClick").should("not.have.been.called");
	});
});
