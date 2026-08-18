import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "@/components/layout/reveal"
import { faqs } from "@/data/content"

export function Faq() {
  return (
    <section className="bg-surface-alt py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Ainda com dúvidas? Aqui estão as respostas mais pedidas antes da
            compra.
          </p>
        </Reveal>

        <Reveal
          delay={100}
          className="mx-auto mt-10 max-w-2xl rounded-2xl border border-border bg-white px-5 sm:px-8"
        >
          <Accordion type="single" collapsible>
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
