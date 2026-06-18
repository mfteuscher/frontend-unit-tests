import { Checkbox } from "@workspace/ui/components/checkbox";

describe("<Checkbox />", () => {
	it("toggles checked state on click", () => {
		cy.mount(<Checkbox aria-label="Accept terms" />);
		cy.get('[role="checkbox"]').as("checkbox");
		cy.get("@checkbox").should("have.attr", "aria-checked", "false");
		cy.get("@checkbox").click();
		cy.get("@checkbox").should("have.attr", "aria-checked", "true");
		cy.get("@checkbox").click();
		cy.get("@checkbox").should("have.attr", "aria-checked", "false");
	});

	it("reflects defaultChecked", () => {
		cy.mount(<Checkbox aria-label="Accept terms" defaultChecked />);
		cy.get('[role="checkbox"]').should("have.attr", "aria-checked", "true");
	});

	it("does not toggle when disabled", () => {
		cy.mount(<Checkbox aria-label="Accept terms" disabled />);
		cy.get('[role="checkbox"]').click({ force: true });
		cy.get('[role="checkbox"]').should("have.attr", "aria-checked", "false");
	});
});
