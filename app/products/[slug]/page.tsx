import Link from "next/link";
import { notFound } from "next/navigation";
import { BRAND_NAME, getProductBySlug, productTiers } from "@/lib/products";
import InvoiceLeadCapture from "../../../components/product-invoice-cta";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return productTiers.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-12 md:px-10 md:py-16">
      <article className="glass-card rounded-3xl p-8 md:p-12">
        <p className="inline-flex rounded-full border border-sky-300/35 bg-sky-300/10 px-3 py-1 text-xs tracking-[0.18em] text-sky-200 uppercase">
          Tier {product.id}
        </p>
        <h1 className="font-heading mt-5 text-3xl font-semibold text-white md:text-5xl">
          {product.name}
        </h1>
        <p className="mt-4 text-2xl font-semibold text-sky-300">{product.price}</p>
        <p className="mt-5 max-w-3xl leading-relaxed text-slate-300">
          {product.description}
        </p>

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-slate-900/30 p-5">
            <h2 className="font-heading text-lg font-medium text-sky-200">
              Best For
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {product.audience}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/30 p-5">
            <h2 className="font-heading text-lg font-medium text-sky-200">
              Expected Outcome
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {product.outcome}
            </p>
          </div>
        </section>

        <section className="mt-8 rounded-xl border border-sky-300/20 p-5">
          <h2 className="font-heading text-lg font-medium text-sky-200">
            What&apos;s Included
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {product.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          <InvoiceLeadCapture
            productName={product.name}
            productPrice={product.price}
            productDescription={product.description}
            brandName={BRAND_NAME}
            paypalLink={product.paypalLink}
          />
          <Link
            href="/"
            className="inline-flex rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-sky-300/45 hover:text-sky-100"
          >
            Back to all tiers
          </Link>
        </div>

        <section className="mt-10 border-t border-white/10 pt-6">
          <h2 className="font-heading text-base font-medium text-sky-200">
            Legal & Company
          </h2>
          <nav className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
            <Link href="/about-us" className="hover:text-sky-200">
              About Us
            </Link>
            <Link href="/terms-of-service" className="hover:text-sky-200">
              Terms of Service
            </Link>
            <Link href="/privacy-policy" className="hover:text-sky-200">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-sky-200">
              Refund Policy
            </Link>
            <Link href="/dmca-ownership" className="hover:text-sky-200">
              DMCA / Ownership
            </Link>
          </nav>
        </section>
      </article>
    </div>
  );
}
