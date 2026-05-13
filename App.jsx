import React, { useState } from 'react';
import { MapPin, Search } from 'lucide-react';

const TransportApp = () => {
  const [activeTab, setActiveTab] = useState('Kampus Baru');
  const [searchQuery, setSearchQuery] = useState('');

  const priceData = {
    'Kampus Baru': [
      { price: 5, locations: ["Dalam Kampus", "Dobi/Hijas Baru", "Blok Fakulti", "DTC / Dewan Kuliah"] },
      { price: 6, locations: ["UPSI Adventure Park", "Damiana PC"] },
      { price: 7, locations: ["Taman Zora PC", "Taman Tulip PC"] },
      { price: 10, locations: ["Pintu Timur / Sekitar", "Taman Bahtera Harmoni", "Tmn Wangsa / Billion", "Tmn Indah / Tmn Segar", "Ketoyong / Kg Berop", "Tmn Malim", "Tmn Bernam", "Stesen Bas Pekan", "KTM", "Kota Malim Prima", "Segi Fresh / DIY"] },
      { price: 15, locations: ["Behrang 2020 / TF"] },
      { price: 16, locations: ["Sekiah Makmur"] },
      { price: 18, locations: ["P. Memandu Naidu"] },
      { price: 20, locations: ["Bernam Jaya", "Teratak Riverview"] }
    ],
    'KTM': [
      { price: 5, locations: ["Pintu Timur / Sekitar", "Stesen Bas Pekan", "Tmn Nusa / Happy", "Tmn Sri Pertama", "Tmn Idaman / Indah", "Kg Berop / Ketoyong", "McDonald's", "Segi Fresh"] },
      { price: 6, locations: ["Bahtera", "Tmn Malim"] },
      { price: 7, locations: ["P. Memandu IMK", "Hari-Hari", "Floyd", "Taman Wangsa Jaya"] },
      { price: 10, locations: ["Tmn Bernam Baru Dalam", "Tmn Bernam Jaya", "Kampus Baru", "Kota Malim Prima", "Klinik Kalumpang"] },
      { price: 15, locations: ["Tasik Proton", "Behrang 2020", "TF Value Mart"] },
      { price: 16, locations: ["Sekiah Makmur"] },
      { price: 18, locations: ["P. Memandu Naidu"] }
    ],
    'Stesen Bas': [
      { price: 6, locations: ["Pintu Timur / Sekitar", "Tmn Bahtera", "Tmn / Kg Berop", "Tmn Indah / Nusa / Happy", "Taman Anggerik / Dominos", "Subway", "McDonald's", "Segi Fresh"] },
      { price: 10, locations: ["Tmn Bernam Baru Dalam", "Kampus Baru", "Kota Malim Prima", "Tmn Bernam Jaya", "Klinik Kalumpang"] },
      { price: 15, locations: ["Tasik Proton", "Bernam Jaya", "Behrang 2020", "TF Value Mart"] },
      { price: 16, locations: ["Sekiah Makmur"] },
      { price: 18, locations: ["P. Memandu Naidu"] }
    ]
  };

  const getColorClasses = (price) => {
    const p = parseInt(price);
    if (p <= 6) return { bg: 'bg-green-50', badge: 'bg-green-600' };
    if (p <= 10) return { bg: 'bg-orange-50', badge: 'bg-orange-500' };
    return { bg: 'bg-red-50', badge: 'bg-red-600' };
  };

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen p-4 font-sans text-gray-800">
      <div className="relative mb-6">
        <Search className="absolute left-3 top-3 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Cari destinasi..." 
          className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-none"
          onChange={(e) => setSearchQuery(e.target.value.toLowerCase())}
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
        {Object.keys(priceData).map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
              activeTab === tab ? 'bg-slate-800 text-white' : 'bg-white border text-gray-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {priceData[activeTab].map((item, idx) => {
          const filtered = item.locations.filter(loc => loc.toLowerCase().includes(searchQuery));
          if (filtered.length === 0) return null;
          const theme = getColorClasses(item.price);

          return (
            <div key={idx} className={`rounded-2xl border overflow-hidden ${theme.bg}`}>
              <div className="p-4 flex justify-between items-center">
                <div className={`px-4 py-1 rounded-full text-white font-bold ${theme.badge}`}>RM {item.price}</div>
                <span className="text-xs text-gray-500">{filtered.length} destinasi</span>
              </div>
              <div className="bg-white p-3 flex flex-wrap gap-2">
                {filtered.map((loc, i) => (
                  <div key={i} className="flex items-center gap-1 bg-gray-50 px-3 py-1.5 rounded-full border text-xs font-medium">
                    <MapPin size={12} className="text-red-500" /> {loc}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TransportApp;
