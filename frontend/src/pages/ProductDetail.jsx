import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/mockData';
import { ShoppingBag, Ruler, Zap } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import SizeGuide from '../components/SizeGuide';

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const product = products.find(p => p.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState('');
  const [currentImage, setCurrentImage] = useState(0);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [showCustomMeasurement, setShowCustomMeasurement] = useState(false);
  const [customMeasurements, setCustomMeasurements] = useState({
    chest: '',
    length: '',
    shoulder: '',
    sleeve: ''
  });

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <button onClick={() => navigate('/')} className="text-sm underline">Return to Home</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize && !showCustomMeasurement) {
      toast({
        title: "Please select a size or provide custom measurements",
        variant: "destructive"
      });
      return;
    }
    
    if (showCustomMeasurement) {
      if (!customMeasurements.chest || !customMeasurements.length) {
        toast({
          title: "Please provide at least chest and length measurements",
          variant: "destructive"
        });
        return;
      }
    }
    
    const cartItem = showCustomMeasurement 
      ? { ...product, size: 'Custom', customMeasurements }
      : { ...product, size: selectedSize };
    
    addToCart(cartItem);
    toast({
      title: "Added to cart",
      description: showCustomMeasurement 
        ? `${product.name} - Custom measurements` 
        : `${product.name} - Size ${selectedSize}`
    });
  };

  const handleBuyNow = () => {
    if (!selectedSize && !showCustomMeasurement) {
      toast({
        title: "Please select a size or provide custom measurements",
        variant: "destructive"
      });
      return;
    }
    
    if (showCustomMeasurement) {
      if (!customMeasurements.chest || !customMeasurements.length) {
        toast({
          title: "Please provide at least chest and length measurements",
          variant: "destructive"
        });
        return;
      }
    }
    
    const cartItem = showCustomMeasurement 
      ? { ...product, size: 'Custom', customMeasurements }
      : { ...product, size: selectedSize };
    
    addToCart(cartItem);
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="aspect-[3/4] bg-gray-100 mb-4">
            <img
              src={product.images[currentImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setCurrentImage(idx)}
                className={`aspect-[3/4] bg-gray-100 cursor-pointer border-2 ${
                  currentImage === idx ? 'border-black' : 'border-transparent'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-4 tracking-wide">{product.name}</h1>
          <div className="flex items-center space-x-3 mb-6">
            <span className="text-2xl font-bold">RS. {product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-xl text-gray-400 line-through">
                RS. {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>

          {/* Size Selection */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold">SELECT SIZE</h3>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowSizeGuide(true)}
                  className="text-xs underline hover:no-underline flex items-center space-x-1"
                >
                  <Ruler className="w-4 h-4" />
                  <span>Size Guide</span>
                </button>
                <button
                  onClick={() => {
                    setShowCustomMeasurement(!showCustomMeasurement);
                    if (!showCustomMeasurement) setSelectedSize('');
                  }}
                  className="text-xs underline hover:no-underline"
                >
                  {showCustomMeasurement ? 'Standard Sizes' : 'Custom Measurement'}
                </button>
              </div>
            </div>

            {!showCustomMeasurement ? (
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 border-2 font-medium transition-colors ${
                      selectedSize === size
                        ? 'border-black bg-black text-white'
                        : 'border-gray-300 hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            ) : (
              <div className="bg-gray-50 p-4 space-y-4">
                <p className="text-xs text-gray-600 mb-4">
                  Provide your measurements in inches for a perfect custom fit
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">Chest *</label>
                    <input
                      type="number"
                      value={customMeasurements.chest}
                      onChange={(e) => setCustomMeasurements({...customMeasurements, chest: e.target.value})}
                      placeholder="e.g., 40"
                      className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Length *</label>
                    <input
                      type="number"
                      value={customMeasurements.length}
                      onChange={(e) => setCustomMeasurements({...customMeasurements, length: e.target.value})}
                      placeholder="e.g., 28"
                      className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Shoulder</label>
                    <input
                      type="number"
                      value={customMeasurements.shoulder}
                      onChange={(e) => setCustomMeasurements({...customMeasurements, shoulder: e.target.value})}
                      placeholder="e.g., 18"
                      className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Sleeve</label>
                    <input
                      type="number"
                      value={customMeasurements.sleeve}
                      onChange={(e) => setCustomMeasurements({...customMeasurements, sleeve: e.target.value})}
                      placeholder="e.g., 8.5"
                      className="w-full px-3 py-2 border border-gray-300 text-sm focus:outline-none focus:border-black"
                    />
                  </div>
                </div>
                <p className="text-xs text-gray-500 italic">
                  * Required fields. Custom orders may take 5-7 additional business days.
                </p>
              </div>
            )}
          </div>

          {/* Add to Cart */}
          <div className="space-y-4">
            <button
              onClick={handleAddToCart}
              className="w-full bg-black text-white py-4 font-medium flex items-center justify-center space-x-2 hover:bg-gray-800 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>ADD TO CART</span>
            </button>
            <button 
              onClick={handleBuyNow}
              className="w-full border-2 border-black py-4 font-medium flex items-center justify-center space-x-2 hover:bg-black hover:text-white transition-colors"
            >
              <Zap className="w-5 h-5" />
              <span>BUY NOW</span>
            </button>
          </div>

          {/* Product Details */}
          <div className="mt-8 space-y-4 text-sm">
            <div className="border-t pt-4">
              <h4 className="font-bold mb-2">PRODUCT DETAILS</h4>
              <ul className="text-gray-600 space-y-1">
                <li>• Premium quality fabric</li>
                <li>• Unisex design</li>
                <li>• Comfortable fit</li>
                <li>• Machine washable</li>
              </ul>
            </div>
            <div className="border-t pt-4">
              <h4 className="font-bold mb-2">SHIPPING & RETURNS</h4>
              <p className="text-gray-600">Free shipping on orders above RS. 2,999. Easy returns within 7 days.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold mb-8">YOU MAY ALSO LIKE</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4).map(p => (
            <div key={p.id} onClick={() => navigate(`/product/${p.id}`)} className="cursor-pointer">
              <div className="aspect-[3/4] bg-gray-100">
                <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div className="mt-4">
                <h3 className="text-sm font-medium">{p.name}</h3>
                <p className="text-sm mt-1">RS. {p.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      <SizeGuide isOpen={showSizeGuide} onClose={() => setShowSizeGuide(false)} />
    </div>
  );
};

export default ProductDetail;
