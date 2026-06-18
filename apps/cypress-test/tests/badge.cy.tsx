import { Badge } from "@workspace/ui/components/badge";

describe("<Badge />", () => {
	it("renders its text", () => {
		cy.mount(<Badge>New</Badge>);
		cy.contains("New").should("be.visible");
	});

	it("applies the secondary variant", () => {
		cy.mount(<Badge variant="secondary">Beta</Badge>);
		cy.contains("Beta").should("have.class", "bg-secondary");
	});

	it("applies the destructive variant", () => {
		cy.mount(<Badge variant="destructive">Error</Badge>);
		cy.contains("Error").should("have.class", "text-destructive");
	});
});
