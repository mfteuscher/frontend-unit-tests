import { test, expect } from "@playwright/experimental-ct-react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@workspace/ui/components/accordion";

// Playwright CT cannot mount a component defined locally in the test file, so
// the markup is composed inline from imported components inside each `mount`.
test.describe("<Accordion />", () => {
	test("shows the default-open item's content", async ({ mount }) => {
		const component = await mount(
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
			</Accordion>,
		);
		await expect(
			component.getByText("We offer standard and express shipping."),
		).toBeVisible();
	});

	test("expands a collapsed item on click", async ({ mount }) => {
		const component = await mount(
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
			</Accordion>,
		);
		await expect(
			component.getByText("Returns are accepted within 30 days."),
		).toBeHidden();
		await component
			.getByRole("button", { name: "What is your return policy?" })
			.click();
		await expect(
			component.getByText("Returns are accepted within 30 days."),
		).toBeVisible();
	});
});
