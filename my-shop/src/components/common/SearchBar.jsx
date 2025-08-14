export default function SearchBar({ value, onChange, placeholder='חיפוש...' }){
  return (
    <input
      className="form-control"
      type="search"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
    />
  )
}
