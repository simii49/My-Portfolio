import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl md:text-6xl font-bold">
        Similoluwa Ajegbemika
      </h1>
      <p className="mt-4 text-lg md:text-xl text-gray-500 max-w-xl">
        A short, punchy line about what you do — we'll write this properly once we get to content.
      </p>
    </main>
  );
}