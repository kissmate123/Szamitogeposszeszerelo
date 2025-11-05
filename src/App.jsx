import React, { useState } from 'react';

const ComponentSelector = ({ name, options, selectedOption, onSelect }) => {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <div className="d-flex flex-wrap gap-2">
          {options.map((option, index) => (
            <button
              key={index}
              className={`btn btn-sm ${selectedOption?.name === option.name ? 'btn-success' : 'btn-outline-secondary'}`}
              onClick={() => onSelect(option)}
            >
              {option.name} - {option.price.toLocaleString()} HUF
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const App = () => {
  const [processor, setProcessor] = useState(null);
  const [memory, setMemory] = useState(null);
  const [motherboard, setMotherboard] = useState(null);
  const [psu, setPsu] = useState(null);
  const [ssd, setSsd] = useState(null);
  const [gpu, setGpu] = useState(null);

  const processors = [
    { name: 'Intel i5-13600K', price: 120000 },
    { name: 'AMD Ryzen 7', price: 150000 },
    { name: 'Intel i9-14900K', price: 220000 },
  ];
 
  const memories = [
    { name: '16GB DDR5', price: 35000 },
    { name: '32GB DDR5', price: 60000 },
    { name: '64GB DDR5', price: 120000 },
  ];

  const motherboards = [
    { name: 'ASUS B650-A', price: 80000 },
    { name: 'Gigabyte B760', price: 60000 },
    { name: 'MSI Z790', price: 120000 },
  ];

  const psus = [
    { name: 'Corsair 750W', price: 45000 },
    { name: 'Seasonic 850W', price: 55000 },
    { name: 'be quiet! 1000W', price: 80000 },
  ];

  const ssds = [
    { name: 'Samsung 1TB', price: 40000 },
    { name: 'WD Black 2TB', price: 70000 },
    { name: 'Crucial 1TB', price: 35000 },
  ];

  const gpus = [
    { name: 'RTX 4060 Ti', price: 250000 },
    { name: 'RX 7700 XT', price: 220000 },
    { name: 'RTX 4070', price: 320000 },
  ];

  const totalPrice = (
    (processor?.price || 0) + 
    (memory?.price || 0) + 
    (motherboard?.price || 0) + 
    (psu?.price || 0) + 
    (ssd?.price || 0) + 
    (gpu?.price || 0)
  );

  const selectedComponents = [
    { label: 'Processzor', component: processor },
    { label: 'Memória', component: memory },
    { label: 'Alaplap', component: motherboard },
    { label: 'Tápegység', component: psu },
    { label: 'SSD', component: ssd },
    { label: 'Videókártya', component: gpu },
  ].filter(item => item.component);

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1 className="text-center mb-4">PC Összeszerelő</h1>
        </div>
      </div>

      <div className="row">
        <div className="col-md-8">
          <ComponentSelector name="Processzor" options={processors} selectedOption={processor} onSelect={setProcessor} />
          <ComponentSelector name="Memória" options={memories} selectedOption={memory} onSelect={setMemory} />
          <ComponentSelector name="Alaplap" options={motherboards} selectedOption={motherboard} onSelect={setMotherboard} />
          <ComponentSelector name="Tápegység" options={psus} selectedOption={psu} onSelect={setPsu} />
          <ComponentSelector name="SSD" options={ssds} selectedOption={ssd} onSelect={setSsd} />
          <ComponentSelector name="Videókártya" options={gpus} selectedOption={gpu} onSelect={setGpu} />
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Kosár</h5>
            </div>
            <div className="card-body">
              {selectedComponents.length > 0 ? (
                <>
                  <ul className="list-unstyled">
                    {selectedComponents.map((item, index) => (
                      <li key={index} className="mb-2">
                        <strong>{item.label}:</strong><br/>
                        {item.component.name}<br/>
                        <span className="text-success">{item.component.price.toLocaleString()} HUF</span>
                      </li>
                    ))}
                  </ul>
                  <hr/>
                  <h4>Összesen: {totalPrice.toLocaleString()} HUF</h4>
                </>
              ) : (
                <p className="text-muted">Még üres a kosár</p>
              )}
            </div>
            <div className="card-footer">
              <button 
                className="btn btn-primary w-100"
                disabled={totalPrice === 0}
              >
                Megrendelés
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;