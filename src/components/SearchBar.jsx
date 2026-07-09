function SearchBar({ search, setSearch }) {
    return (
      <div className="my-8">
        <input
          type="text"
          placeholder="Cari berita..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          className="w-full p-3 border rounded-lg shadow"
        />
      </div>
    );
  }
  
  export default SearchBar;