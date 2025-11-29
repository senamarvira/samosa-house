import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface Purchase {
  id: string;
  itemName: string;
  supplier: string;
  quantity: number;
  costPerUnit: number;
  totalCost: number;
  date: Date;
}

export function PurchaseSection() {
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [purchases, setPurchases] = useState<Purchase[]>([
    {
      id: '1',
      itemName: 'Coffee Beans',
      supplier: 'Premium Coffee Co.',
      quantity: 50,
      costPerUnit: 12.5,
      totalCost: 625,
      date: new Date('2025-11-25'),
    },
    {
      id: '2',
      itemName: 'Milk',
      supplier: 'Local Dairy',
      quantity: 100,
      costPerUnit: 3.5,
      totalCost: 350,
      date: new Date('2025-11-26'),
    },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    itemName: '',
    supplier: '',
    quantity: '',
    costPerUnit: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const quantity = Number(formData.quantity);
    const costPerUnit = Number(formData.costPerUnit);
    const newPurchase: Purchase = {
      id: Date.now().toString(),
      itemName: formData.itemName,
      supplier: formData.supplier,
      quantity,
      costPerUnit,
      totalCost: quantity * costPerUnit,
      date: new Date(),
    };
    setPurchases([newPurchase, ...purchases]);
    setFormData({ itemName: '', supplier: '', quantity: '', costPerUnit: '' });
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    setPurchases(purchases.filter(purchase => purchase.id !== id));
  };

  const getFilteredPurchases = () => {
    return purchases.filter(purchase => {
      return purchase.date.getMonth() + 1 === selectedMonth && 
             purchase.date.getFullYear() === selectedYear;
    });
  };

  const filteredPurchases = getFilteredPurchases();
  const totalSpent = filteredPurchases.reduce((sum, purchase) => sum + purchase.totalCost, 0);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);
  const months = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' },
  ];

  return (
    <div>
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-gray-900">Purchase Records</h2>
          <button
            onClick={() => setIsAdding(true)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Purchase
          </button>
        </div>
        <div className="flex gap-2">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          >
            {months.map(month => (
              <option key={month.value} value={month.value}>
                {month.label}
              </option>
            ))}
          </select>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          >
            {years.map(year => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="text-gray-600 mb-1">Total Purchases</div>
          <div className="text-gray-900">{filteredPurchases.length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="text-gray-600 mb-1">Total Spent</div>
          <div className="text-gray-900">${totalSpent.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="text-gray-600 mb-1">Average Purchase</div>
          <div className="text-gray-900">
            ${filteredPurchases.length > 0 ? (totalSpent / filteredPurchases.length).toFixed(2) : '0.00'}
          </div>
        </div>
      </div>

      {/* Add Purchase Form */}
      {isAdding && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
          <h3 className="text-gray-900 mb-4">Add New Purchase</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Item Name</label>
                <input
                  type="text"
                  required
                  value={formData.itemName}
                  onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="e.g., Coffee Beans"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Supplier</label>
                <input
                  type="text"
                  required
                  value={formData.supplier}
                  onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="e.g., Premium Coffee Co."
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Quantity</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Cost Per Unit ($)</label>
                <input
                  type="number"
                  required
                  step="0.01"
                  min="0"
                  value={formData.costPerUnit}
                  onChange={(e) => setFormData({ ...formData, costPerUnit: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>
            </div>
            {formData.quantity && formData.costPerUnit && (
              <div className="bg-gray-100 p-4 rounded-lg border border-gray-300">
                <div className="text-gray-700">
                  Total Cost: 
                  <span className="text-gray-900 ml-2">
                    ${(Number(formData.quantity) * Number(formData.costPerUnit)).toFixed(2)}
                  </span>
                </div>
              </div>
            )}
            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-900 transition-colors"
              >
                Add Purchase
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAdding(false);
                  setFormData({ itemName: '', supplier: '', quantity: '', costPerUnit: '' });
                }}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Purchases Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
        <table className="w-full">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-gray-700">Date</th>
              <th className="px-6 py-3 text-left text-gray-700">Item</th>
              <th className="px-6 py-3 text-left text-gray-700">Supplier</th>
              <th className="px-6 py-3 text-left text-gray-700">Quantity</th>
              <th className="px-6 py-3 text-left text-gray-700">Cost/Unit</th>
              <th className="px-6 py-3 text-left text-gray-700">Total Cost</th>
              <th className="px-6 py-3 text-left text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPurchases.map((purchase, index) => (
              <tr key={purchase.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-gray-900">
                  {purchase.date.toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-gray-900">{purchase.itemName}</td>
                <td className="px-6 py-4 text-gray-700">{purchase.supplier}</td>
                <td className="px-6 py-4 text-gray-900">{purchase.quantity}</td>
                <td className="px-6 py-4 text-gray-900">${purchase.costPerUnit.toFixed(2)}</td>
                <td className="px-6 py-4 text-gray-900">${purchase.totalCost.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleDelete(purchase.id)}
                    className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredPurchases.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No purchase records found for the selected period
          </div>
        )}
      </div>
    </div>
  );
}
