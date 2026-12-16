import { BluginBlog, getBluginBlogMetadata } from "@blugin/embed/next";
import Cta from "@/components/home/cta";

export const generateMetadata = ({ searchParams }) => getBluginBlogMetadata({ searchParams });

export default function BlogPage({ searchParams }) {
  return (
    <>
      <section className="bg-[#FAFAF9] px-4 pb-12 pt-40 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex rounded-full bg-[#84212E]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#84212E]">
            Next Chapter Overseas
          </span>
          <h1 className="mt-5 text-4xl font-bold text-[#1F2430] sm:text-5xl">
            Insights for your global journey
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-[#5C6070]">
            Guidance, updates, and stories to help you make confident choices
            about studying overseas.
          </p>
        </div>
      </section>
      <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <BluginBlog searchParams={searchParams} />
      </main>
      <Cta />
    </>
  );
}
