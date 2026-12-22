"use client";

import Script from "next/script";

export default function BluginWidget2() {
  return (
    <>
      <div className="blugin-testimonials" data-widget="6b224390edb7fa8fc45123e5" />
      <Script src="https://blugin.cloud/widget/v1/blugin-testimonials.js" strategy="afterInteractive" onReady={() => window.BluginTestimonials?.mount()} />
    </>
  );
}