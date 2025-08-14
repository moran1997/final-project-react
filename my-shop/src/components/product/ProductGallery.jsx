export default function ProductGallery({ images }){
  if(!images || images.length===0) return null
  return (
    <div className="d-flex gap-2 flex-wrap">
      {images.map((src,idx)=>(
        <img key={idx} src={src} alt={`img-${idx}`} style={{width:120,height:120,objectFit:'cover',borderRadius:8}}/>
      ))}
    </div>
  )
}
