import React, { useState, useEffect } from 'react';
import { X, Gift } from 'lucide-react';
import { Dialog, DialogContent } from './ui/dialog';

const SpinWheel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [prize, setPrize] = useState(null);
  const [email, setEmail] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(true);

  const prizes = [
    { label: '10% OFF', color: '#FF6B6B', discount: 10 },
    { label: '5% OFF', color: '#4ECDC4', discount: 5 },
    { label: '15% OFF', color: '#FFE66D', discount: 15 },
    { label: 'FREE SHIPPING', color: '#95E1D3', discount: 'shipping' },
    { label: '20% OFF', color: '#F38181', discount: 20 },
    { label: '5% OFF', color: '#AA96DA', discount: 5 },
    { label: '10% OFF', color: '#FCBAD3', discount: 10 },
    { label: 'TRY AGAIN', color: '#A8D8EA', discount: 0 }
  ];

  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisitedBluorng');
    if (!hasVisited) {
      // Show popup after 2 seconds on first visit
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSpin = () => {
    if (!email || isSpinning) return;
    
    setIsSpinning(true);
    const spins = 5 + Math.random() * 5; // 5-10 full rotations
    const randomDegree = Math.floor(Math.random() * 360);
    const totalRotation = spins * 360 + randomDegree;
    
    setRotation(totalRotation);

    setTimeout(() => {
      const prizeIndex = Math.floor(((360 - (randomDegree % 360)) / 360) * prizes.length);
      setPrize(prizes[prizeIndex]);
      setIsSpinning(false);
      setShowEmailForm(false);
      localStorage.setItem('hasVisitedBluorng', 'true');
      
      // Store the discount code
      if (prizes[prizeIndex].discount !== 0) {
        const code = `SPIN${prizes[prizeIndex].discount}`;
        localStorage.setItem('discountCode', code);
      }
    }, 4000);
  };

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('hasVisitedBluorng', 'true');
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 transition-opacity"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="text-center py-6">
          {showEmailForm && !prize ? (
            <>
              <div className="mb-4">
                <Gift className="w-16 h-16 mx-auto text-pink-500" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Welcome to BLUORNG!</h2>
              <p className="text-gray-600 mb-6">Spin the wheel for a chance to win exclusive discounts!</p>
              
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-300 mb-4 focus:outline-none focus:border-black"
              />

              {/* Spin Wheel */}
              <div className="relative w-64 h-64 mx-auto mb-6">
                <div 
                  className="w-full h-full rounded-full relative transition-transform duration-4000 ease-out"
                  style={{ 
                    transform: `rotate(${rotation}deg)`,
                    transitionDuration: isSpinning ? '4s' : '0s'
                  }}
                >
                  {prizes.map((prize, index) => {
                    const angle = (360 / prizes.length) * index;
                    return (
                      <div
                        key={index}
                        className="absolute w-full h-full"
                        style={{
                          transform: `rotate(${angle}deg)`,
                          clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%)'
                        }}
                      >
                        <div
                          className="w-full h-full flex items-start justify-center pt-8"
                          style={{ backgroundColor: prize.color }}
                        >
                          <span 
                            className="text-xs font-bold text-white transform -rotate-90"
                            style={{ transform: `rotate(${22.5 - angle}deg)` }}
                          >
                            {prize.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                  {/* Center circle */}
                  <div className="absolute top-1/2 left-1/2 w-12 h-12 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 border-4 border-gray-800 flex items-center justify-center">
                    <div className="w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-12 border-t-red-600 transform -translate-y-8"></div>
                  </div>
                </div>
                {/* Arrow pointer */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-10">
                  <div className="w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-12 border-t-red-600"></div>
                </div>
              </div>

              <button
                onClick={handleSpin}
                disabled={!email || isSpinning}
                className="w-full bg-black text-white py-3 font-bold uppercase disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-gray-800 transition-colors"
              >
                {isSpinning ? 'SPINNING...' : 'SPIN TO WIN'}
              </button>
            </>
          ) : prize && (
            <>
              <div className="mb-4">
                <Gift className="w-20 h-20 mx-auto text-green-500" />
              </div>
              <h2 className="text-3xl font-bold mb-4">🎉 Congratulations! 🎉</h2>
              {prize.discount === 0 ? (
                <p className="text-xl mb-6">Better luck next time! But don't worry, you still get <strong>5% OFF</strong> on your first order!</p>
              ) : prize.discount === 'shipping' ? (
                <>
                  <p className="text-xl mb-2">You won <strong>FREE SHIPPING</strong>!</p>
                  <p className="text-gray-600 mb-6">Use code: <span className="font-bold text-lg">SPINSHIP</span></p>
                </>
              ) : (
                <>
                  <p className="text-xl mb-2">You won <strong>{prize.discount}% OFF</strong>!</p>
                  <p className="text-gray-600 mb-6">Use code: <span className="font-bold text-lg">SPIN{prize.discount}</span></p>
                </>
              )}
              <button
                onClick={() => {
                  handleClose();
                  window.location.href = '/shop';
                }}
                className="w-full bg-black text-white py-3 font-bold uppercase hover:bg-gray-800 transition-colors"
              >
                START SHOPPING
              </button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SpinWheel;
