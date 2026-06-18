import { Input } from "@workspace/ui/components/input";

describe("<Input />", () => {
	it("shows its placeholder", () => {
		cy.mount(<Input placeholder="Email" />);
		cy.get("input").should("have.attr", "placeholder", "Email");
	});

	it("updates its value as the user types", () => {
		cy.mount(<Input placeholder="Email" />);
		cy.get("input").type("hello@example.com");
		cy.get("input").should("have.value", "hello@example.com");
	});

	it("respects the type attribute", () => {
		cy.mount(<Input type="password" placeholder="Password" />);
		cy.get("input").should("have.attr", "type", "password");
	});

	it("is not editable when disabled", () => {
		cy.mount(<Input placeholder="Email" disabled />);
		cy.get("input").should("be.disabled");
	});
});
