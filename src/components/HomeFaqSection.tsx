import { useId, useState } from 'react';

const HOME_FAQS = [
  {
    question: 'How much does pest control cost in Mumbai?',
    answer:
      'Pest control in Mumbai starts from ₹1,000 for a 1RK cockroach treatment (brochure starting rate, excl. GST). Your exact price depends on pest type, home size and treatment quality, and appears instantly in the booking form before you book.',
  },
  {
    question: 'Is pest control safe for kids and pets?',
    answer:
      'Yes. We offer herbal and odourless-gel options using CIB&RC-approved products. Technicians share safe re-entry time and preparation steps before the visit, so you know when kids and pets can return to treated rooms.',
  },
  {
    question: 'Do you offer same-day pest control in Mumbai?',
    answer:
      'Yes. Same-day slots are available in most areas when you book before noon. Call or WhatsApp +91 77100 32627 to confirm the next available visit.',
  },
  {
    question: 'What does the 365-day warranty cover?',
    answer:
      'On eligible treatments, the 365-day warranty covers free re-visits if the same pest returns within the warranty period. You also get a written service report after the job.',
  },
  {
    question: 'Do I need to empty my kitchen before treatment?',
    answer:
      'For Standard spray + gel, utensil removal is required and the treated area should stay unused for about 3 hours. Premium odourless gel usually needs no utensil removal for the gel treatment. We confirm prep steps when you book.',
  },
  {
    question: 'How often should I get pest control done at home?',
    answer:
      'Many homes book a one-time treatment first, then switch to an AMC (annual plan with multiple visits) for ongoing protection—especially for cockroaches and monsoon pests. Frequency depends on infestation level and property type.',
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'We serve Mumbai, Navi Mumbai, Thane, Pune and Lonavala, including major localities like Andheri, Bandra, Powai, Vashi, Kharghar, Mira Road, Kalyan and more. Each city has its own service page with local coverage details.',
  },
] as const;

export default function HomeFaqSection() {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="home-faq" aria-labelledby="home-faq-heading">
      <div className="home-faq-inner">
        <header className="home-faq-header">
          <h2 id="home-faq-heading" className="home-faq-title">
            Pest Control FAQs
          </h2>
          <p className="home-faq-sub">
            Quick answers to the questions customers ask most.
          </p>
        </header>

        <div className="home-faq-list">
          {HOME_FAQS.map((item, index) => {
            const open = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;

            return (
              <div
                key={item.question}
                className={`home-faq-item${open ? ' is-open' : ''}`}
              >
                <h3 className="home-faq-question">
                  <button
                    id={buttonId}
                    type="button"
                    className="home-faq-trigger"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <span className="home-faq-icon" aria-hidden="true">
                      {open ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="home-faq-panel"
                  hidden={!open}
                >
                  <p className="home-faq-answer">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
