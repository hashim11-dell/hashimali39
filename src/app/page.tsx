import Image from "next/image";

export default function HomePage() {
  return (
    <section className="text-center space-y-6">
      <h2 className="text-4xl font-bold text-amber-900">Welcome to Tea Cafe</h2>
      <p className="text-lg text-gray-700">
        Enjoy the finest collection of teas from around the world.
      </p>
      <div className="flex justify-center">
        <Image
          src="/tea.jpeg"
          alt="Tea cup"
          width={300}
          height={200}
          className="rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}
