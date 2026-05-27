import Link from 'next/link';
import { AnimatedCounter } from '@/components/animated-counter';
import { products } from '@/data/site';

const counters = [ ['45+', 'Years of Impact'], ['1200+', 'Employees'], ['15', 'African Markets'], ['98%', 'Quality Compliance'] ];

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-bidco-charcoal text-white">
        <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover opacity-30" src="https://cdn.coverr.co/videos/coverr-factory-plant-1579/1080p.mp4" />
        <div className="container-x relative section">
          <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">Powering Africa Through Innovation & Manufacturing Excellence</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">Premium FMCG manufacturing built on sustainability, scale, and trust.</p>
          <div className="mt-8 flex gap-4"><Link href="/products" className="rounded-full bg-bidco-green px-6 py-3">Explore Products</Link><Link href="/contact" className="rounded-full border border-white px-6 py-3">Partner With Us</Link></div>
        </div>
      </section>
      <section className="section container-x grid gap-8 md:grid-cols-4">{counters.map(([v,l])=> <AnimatedCounter key={l} value={v} label={l} />)}</section>
      <section className="section container-x"><h2 className="text-3xl font-bold">Product Categories</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{products.map(p=> <div key={p.slug} className="glass p-5"><p className="text-sm text-bidco-gold">{p.category}</p><h3 className="font-semibold">{p.name}</h3><p className="text-sm">{p.spec}</p></div>)}</div></section>
    </main>
  );
}
