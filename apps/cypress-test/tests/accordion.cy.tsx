import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@workspace/ui/components/accordion";

describe("<Accordion />", () => {
	const Example = () => (
		<Accordion defaultValue={["shipping"]} className="w-96">
			<AccordionItem value="shipping">
				<AccordionTrigger>What are your shipping options?</AccordionTrigger>
				<AccordionContent>
					We offer standard and express shipping.
				</AccordionContent>
			</AccordionItem>
			<AccordionItem value="returns">
				<AccordionTrigger>What is your return policy?</AccordionTrigger>
				<AccordionContent>
					Returns are accepted within 30 days.
				</AccordionContent>
			</AccordionItem>
		</Accordion>
	);

	it("shows the default-open item's content", () => {
		cy.mount(<Example />);
		cy.contains("We offer standard and express shipping.").should("be.visible");
	});

	it("expands a collapsed item on click", () => {
		cy.mount(<Example />);
		cy.contains("Returns are accepted within 30 days.").should("not.exist");
		cy.contains("button", "What is your return policy?").click();
		cy.contains("Returns are accepted within 30 days.").should("be.visible");
	});
});
