function Card({ item }) {
    return (
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 duration-300">
  
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-56 object-cover"
        />
  
        <div className="p-5">
  
          <h2 className="font-bold text-lg mb-3">
            {item.title}
          </h2>
  
          <p className="text-gray-600">
            {item.summary}
          </p>
  
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 font-bold mt-4 inline-block"
          >
            Baca Selengkapnya
          </a>
  
        </div>
      </div>
    );
  }
  
  export default Card;