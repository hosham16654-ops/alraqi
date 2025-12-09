
export default function ProductCard({product}){
  return (
    <div style={{background:'#fff', color:'#111', borderRadius:8, overflow:'hidden', boxShadow:'0 4px 12px rgba(0,0,0,0.1)'}}>
      <img src={product.img} alt={product.title} style={{width:'100%',height:200,objectFit:'cover'}}/>
      <div style={{padding:12}}>
        <h3 style={{margin:0}}>{product.title}</h3>
        <p style={{margin:'8px 0 0'}}>{product.price}</p>
        <button style={{marginTop:12,background:'#C8A24F',border:'none',padding:'8px 12px',borderRadius:6}}>أضف إلى السلة</button>
      </div>
    </div>
  )
}
