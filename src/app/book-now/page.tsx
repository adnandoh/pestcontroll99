import { Suspense } from 'react';
import HomeQuoteForm from '@/components/HomeQuoteForm';
import PageMeta from '@/components/PageMeta';

function BookNowForm() {
  return (
    <div className="book-now-form-shell home-booking-app">
      <HomeQuoteForm formTitle="Book Your Service" />
    </div>
  );
}

export default function BookNowPage() {
  return (
    <main className="book-now-page">
      <PageMeta
        title="Book Now | Pest Control 99"
        description="Book pest control online for Mumbai, Navi Mumbai, Thane & Pune. Instant quote, same-day service, herbal options safe for kids and pets."
        canonical="https://www.pestcontrol99.com/book-now/"
        ogUrl="https://www.pestcontrol99.com/book-now/"
      />
      <h1 className="sr-only">Book Now — Pest Control 99</h1>
      <Suspense
        fallback={
          <div className="book-now-form-shell book-now-form-shell--loading" aria-hidden="true">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
          </div>
        }
      >
        <BookNowForm />
      </Suspense>
    </main>
  );
}
