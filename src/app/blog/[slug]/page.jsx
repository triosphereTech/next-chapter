import { BluginPost, getBluginPostMetadata } from "@blugin/embed/next";
import Cta from "@/components/home/cta";

export async function generateMetadata({ params }) {
  return getBluginPostMetadata((await params).slug);
}

export default async function PostPage({ params }) {
  return (
    <>
      <main className="mx-auto w-full max-w-7xl px-4 pb-12 pt-36 sm:px-6 lg:px-8">
        <BluginPost slug={(await params).slug} />
      </main>
      <Cta />
    </>
  );
}
