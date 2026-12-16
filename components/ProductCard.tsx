import Image from "next/image";
import type { Product } from "@/data/products";

export function ProductCard({ image, title, description, price }: Product) {
  return <article className="w-full rounded-xl bg-white p-2 shadow-sm">
    <div className="relative aspect-square overflow-hidden rounded-lg bg-[#edf0f0]">
      <Image src={image} alt={title} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" className="object-contain p-3" />
    </div>
    <h2 className="mt-2 text-[11px] font-extrabold leading-tight lowercase text-slate-900">{title}</h2>
    <p className="mt-1 min-h-7 text-[8px] leading-[1.25] text-slate-600">{description}</p>
    <p className="mt-1 text-[9px] font-semibold text-slate-800">{price.toLocaleString("ru-RU")} ₽</p>
    <button type="button" className="mt-2 rounded-full bg-sky-800 px-3 py-1 text-[7px] font-bold uppercase text-white transition-colors hover:bg-sky-950">В корзину</button>
  </article>;
}
