"use client";

import Script from "next/script";

export default function BluginWidget() {
  return (
    <>
      <div className="blugin-chatbot" data-widget="6b1ac1377bfccd0f6637b95c" />
      <Script src="https://blugin.cloud/widget/blugin-chatbot.js" strategy="afterInteractive" onReady={() => window.BluginChatbot?.mount()} />
    </>
  );
}