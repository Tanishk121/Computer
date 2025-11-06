import React, { useState } from 'react';
import { X, Ruler } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

const SizeGuide = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Ruler className="w-5 h-5" />
            <span>Size Guide</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* T-Shirts & Shirts Size Chart */}
          <div>
            <h3 className="text-lg font-bold mb-3">T-Shirts & Shirts (in inches)</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2">Size</th>
                    <th className="border border-gray-300 px-4 py-2">Chest</th>
                    <th className="border border-gray-300 px-4 py-2">Length</th>
                    <th className="border border-gray-300 px-4 py-2">Shoulder</th>
                    <th className="border border-gray-300 px-4 py-2">Sleeve</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">S</td>
                    <td className="border border-gray-300 px-4 py-2">38</td>
                    <td className="border border-gray-300 px-4 py-2">27</td>
                    <td className="border border-gray-300 px-4 py-2">17</td>
                    <td className="border border-gray-300 px-4 py-2">8</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2 font-medium">M</td>
                    <td className="border border-gray-300 px-4 py-2">40</td>
                    <td className="border border-gray-300 px-4 py-2">28</td>
                    <td className="border border-gray-300 px-4 py-2">18</td>
                    <td className="border border-gray-300 px-4 py-2">8.5</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">L</td>
                    <td className="border border-gray-300 px-4 py-2">42</td>
                    <td className="border border-gray-300 px-4 py-2">29</td>
                    <td className="border border-gray-300 px-4 py-2">19</td>
                    <td className="border border-gray-300 px-4 py-2">9</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2 font-medium">XL</td>
                    <td className="border border-gray-300 px-4 py-2">44</td>
                    <td className="border border-gray-300 px-4 py-2">30</td>
                    <td className="border border-gray-300 px-4 py-2">20</td>
                    <td className="border border-gray-300 px-4 py-2">9.5</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">XXL</td>
                    <td className="border border-gray-300 px-4 py-2">46</td>
                    <td className="border border-gray-300 px-4 py-2">31</td>
                    <td className="border border-gray-300 px-4 py-2">21</td>
                    <td className="border border-gray-300 px-4 py-2">10</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Hoodies & Sweatshirts */}
          <div>
            <h3 className="text-lg font-bold mb-3">Hoodies & Sweatshirts (in inches)</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2">Size</th>
                    <th className="border border-gray-300 px-4 py-2">Chest</th>
                    <th className="border border-gray-300 px-4 py-2">Length</th>
                    <th className="border border-gray-300 px-4 py-2">Shoulder</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">S</td>
                    <td className="border border-gray-300 px-4 py-2">40</td>
                    <td className="border border-gray-300 px-4 py-2">26</td>
                    <td className="border border-gray-300 px-4 py-2">18</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2 font-medium">M</td>
                    <td className="border border-gray-300 px-4 py-2">42</td>
                    <td className="border border-gray-300 px-4 py-2">27</td>
                    <td className="border border-gray-300 px-4 py-2">19</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">L</td>
                    <td className="border border-gray-300 px-4 py-2">44</td>
                    <td className="border border-gray-300 px-4 py-2">28</td>
                    <td className="border border-gray-300 px-4 py-2">20</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2 font-medium">XL</td>
                    <td className="border border-gray-300 px-4 py-2">46</td>
                    <td className="border border-gray-300 px-4 py-2">29</td>
                    <td className="border border-gray-300 px-4 py-2">21</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-medium">XXL</td>
                    <td className="border border-gray-300 px-4 py-2">48</td>
                    <td className="border border-gray-300 px-4 py-2">30</td>
                    <td className="border border-gray-300 px-4 py-2">22</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* How to Measure */}
          <div className="bg-gray-50 p-4 rounded">
            <h3 className="text-lg font-bold mb-3">How to Measure</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li><strong>Chest:</strong> Measure around the fullest part of your chest, keeping the tape horizontal.</li>
              <li><strong>Length:</strong> Measure from the highest point of the shoulder to the bottom hem.</li>
              <li><strong>Shoulder:</strong> Measure from one shoulder point to the other across the back.</li>
              <li><strong>Sleeve:</strong> Measure from the shoulder seam to the end of the sleeve.</li>
            </ul>
          </div>

          {/* Note */}
          <div className="text-xs text-gray-500 italic">
            Note: All measurements are approximate and may vary by 0.5-1 inch due to the nature of the fabric.
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SizeGuide;
