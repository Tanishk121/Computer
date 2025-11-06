import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, storeLocations } from '../data/mockData';

const Home = () => {
  const newProducts = products.filter(p => p.isNew);
  const moreProducts = products.filter(p => !p.isNew);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[80vh] bg-gray-100 flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=1600"
            alt="Hero"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        </div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-6xl font-bold mb-4 tracking-tight">EXTENSION OF YOUR EXPRESSION</h1>
          <Link 
            to="/shop" 
            className="inline-block mt-8 px-8 py-3 bg-white text-black font-medium hover:bg-gray-100 transition-colors"
          >
            SHOP ALL
          </Link>
        </div>
      </div>

      {/* Latest Drop Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">LATEST DROP</h2>
          <Link to="/new-in" className="text-sm font-medium underline hover:no-underline">
            DISCOVER MORE
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Divider Image */}
      <div className="h-96 bg-gray-100">
        <img
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600"
          alt="Brand Image"
          className="w-full h-full object-cover"
        />
      </div>

      {/* More From BLUORNG Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">MORE FROM BLUORNG</h2>
          <Link to="/shop" className="text-sm font-medium underline hover:no-underline">
            DISCOVER MORE
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {moreProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Store Locations */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">STORE LOCATIONS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {storeLocations.map((store, index) => (
              <div key={index} className="bg-white overflow-hidden">
                <div className="h-64">
                  <img
                    src={store.image}
                    alt={store.city}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2">{store.city}</h3>
                  <p className="text-sm text-gray-600 mb-2">{store.address}</p>
                  <p className="text-sm font-medium">{store.phone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-6">
          Feel the Luxury of Premium Streetwear with BLUORNG - Best Unisex Clothing Brand in India
        </h2>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            Streetwear is now widely accepted as a popular style that comes from the underground culture, and India is no exception. 
            The once-popular apparel of loose-fitting jeans, graphic t-shirts, and high-top sneakers has evolved into a statement of freedom, luxury, and creativity.
          </p>
          <p>
            Embodying the essence of premium street fashion, BLUORNG is a rising luxury streetwear clothing brand in India. 
            With the rise of streetwear culture in India, the sense of comfort and fashion comes hand in hand.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
