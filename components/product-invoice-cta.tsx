"use client";

import { useState } from "react";
import InvoiceLeadModal from "@/components/invoice-lead-modal";

export default function InvoiceLeadCapture(props: {
  productName: string;
  productPrice: string;
  productDescription: string;
  brandName: string;
  paypalLink: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex rounded-lg border border-sky-300/45 bg-sky-300/15 px-5 py-2.5 text-sm font-medium text-sky-100 transition hover:scale-[1.03] hover:border-sky-300/80 hover:bg-sky-300/25"
      >
        Get your payment link
      </button>
      <InvoiceLeadModal
        open={open}
        onClose={() => setOpen(false)}
        productName={props.productName}
        productPrice={props.productPrice}
        productDescription={props.productDescription}
        brandName={props.brandName}
        paypalLink={props.paypalLink}
      />
    </>
  );
}

