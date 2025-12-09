
import Link from 'next/link'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const featured = [
    {id:1, title:'سماعات لاسلكية', price:'199 SAR', img:'/assets/sample1.jpg'},
    {id:2, title:'معطر منزلي', price:'49 SAR', img:'/assets/sample2.jpg'},
    {id:3, title:'طقم أواني', price:'299 SAR', img:'/assets/sample3.jpg'}
  ]
  return (
    <main style={{direction:'rtl', fontFamily:'Cairo, sans-serif'}}>
      <header style={{background:'#111', color:'#fff', padding:20, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <img src="/assets/logo.png" alt="logo" style={{height:56}}/>
          <h1 style={{margin:0}}>الراقي لجميع المنتجات</h1>
        </div>
        <input placeholder="ابحث عن منتج..." style={{padding:8,borderRadius:8,border:'1px solid #333'}}/>
      </header>

      <section style={{padding:24}}>
        <h2>منتجات مميزة</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:16,marginTop:12}}>
          {featured.map(p=> <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </main>
  )
}
