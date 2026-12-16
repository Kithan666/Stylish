import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  return <main className="mx-auto min-h-screen max-w-5xl px-3 py-3 sm:px-5 sm:py-6">
    <section aria-label="Коллекция товаров" className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => <ProductCard key={product.id} {...product} />)}
    </section>
    <div className="mt-3 flex justify-center"><button type="button" className="rounded-full bg-sky-800 px-5 py-2 text-[9px] font-bold uppercase tracking-wide text-white transition-colors hover:bg-sky-950">Смотреть всю коллекцию</button></div>
  </main>;
}
