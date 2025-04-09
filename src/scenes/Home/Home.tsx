import { CarInquiryForm } from "@/shared";

export function Home() {
  return (
    <div className="h-full bg-gray-50 flex-col justify-between">
      <main className="max-w-6xl p-4 text-center flex-col place-self-center mx-auto px-4 py-8">
        <section className="mb-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-4">
              Find Your Perfect Ride
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Browse our extensive collection of quality vehicles and request
              more information.
            </p>
          </div>
        </section>

        <section className="max-w-lg mx-auto bg-white rounded-lg shadow-md p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Request Information
          </h2>
          <CarInquiryForm />
        </section>
      </main>
    </div>
  );
}
