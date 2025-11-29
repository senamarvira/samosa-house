import { useState } from 'react';
import { Calendar, Trash2, ArrowLeft, Download, Printer } from 'lucide-react';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface Sale {
  id: string;
  type: 'table' | 'customer';
  identifier: string;
  items: OrderItem[];
  total: number;
  timestamp: Date;
  customerName?: string;
  cashAmount?: number;
  onlineAmount?: number;
}

interface SaleHistorySectionProps {
  isLoggedIn: boolean;
}

export function SaleHistorySection({ isLoggedIn }: SaleHistorySectionProps) {
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  
  // Mock data - in production this would come from a database
  const [sales, setSales] = useState<Sale[]>([
    {
      id: '1',
      type: 'table',
      identifier: 'Table 5',
      customerName: 'Table 5',
      items: [
        { id: '1', name: 'Cappuccino', price: 4.5, quantity: 2 },
        { id: '2', name: 'Croissant', price: 3.0, quantity: 2 },
      ],
      total: 15.0,
      cashAmount: 15.0,
      onlineAmount: 0,
      timestamp: new Date('2025-11-27T10:30:00'),
    },
    {
      id: '2',
      type: 'customer',
      identifier: 'John Doe',
      customerName: 'John Doe',
      items: [
        { id: '3', name: 'Latte', price: 4.5, quantity: 1 },
        { id: '4', name: 'Sandwich', price: 6.5, quantity: 1 },
      ],
      total: 11.0,
      cashAmount: 5.0,
      onlineAmount: 6.0,
      timestamp: new Date('2025-11-27T14:20:00'),
    },
    {
      id: '3',
      type: 'table',
      identifier: 'Table 3',
      customerName: 'Sarah Smith',
      items: [
        { id: '5', name: 'Espresso', price: 3.5, quantity: 3 },
        { id: '6', name: 'Cheesecake', price: 5.5, quantity: 2 },
      ],
      total: 21.5,
      cashAmount: 0,
      onlineAmount: 21.5,
      timestamp: new Date('2025-11-26T16:45:00'),
    },
  ]);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this sale?')) {
      setSales(sales.filter(sale => sale.id !== id));
    }
  };

  const getFilteredSales = () => {
    return sales.filter(sale => {
      return sale.timestamp.getMonth() + 1 === selectedMonth && 
             sale.timestamp.getFullYear() === selectedYear;
    });
  };

  const handlePrintBill = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    alert('PDF download feature would be implemented here');
  };

  const filteredSales = getFilteredSales();
  const totalRevenue = filteredSales.reduce((sum, sale) => sum + sale.total, 0);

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

  // Detail View
  if (selectedSale) {
    return (
      <div>
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setSelectedSale(null)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h2 className="text-gray-900">Sale Details</h2>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200 max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="text-gray-900 mb-2">Samosa House and Chinese</h3>
            <p className="text-gray-600 text-sm">Sale Receipt</p>
          </div>

          <div className="mb-6 pb-6 border-b border-gray-200">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-gray-600 text-sm">Date</div>
                <div className="text-gray-900">{selectedSale.timestamp.toLocaleDateString()}</div>
              </div>
              <div>
                <div className="text-gray-600 text-sm">Time</div>
                <div className="text-gray-900">{selectedSale.timestamp.toLocaleTimeString()}</div>
              </div>
              <div>
                <div className="text-gray-600 text-sm">Bill No.</div>
                <div className="text-gray-900">#{selectedSale.id}</div>
              </div>
              <div>
                <div className="text-gray-600 text-sm">Customer</div>
                <div className="text-gray-900">{selectedSale.customerName || selectedSale.identifier}</div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-gray-900 mb-3">Items</h4>
            <table className="w-full">
              <thead className="border-b border-gray-200">
                <tr>
                  <th className="text-left py-2 text-gray-700">Item</th>
                  <th className="text-center py-2 text-gray-700">Qty</th>
                  <th className="text-right py-2 text-gray-700">Price</th>
                  <th className="text-right py-2 text-gray-700">Total</th>
                </tr>
              </thead>
              <tbody>
                {selectedSale.items.map(item => (
                  <tr key={item.id} className="border-b border-gray-100">
                    <td className="py-3 text-gray-900">{item.name}</td>
                    <td className="py-3 text-center text-gray-900">{item.quantity}</td>
                    <td className="py-3 text-right text-gray-900">${item.price.toFixed(2)}</td>
                    <td className="py-3 text-right text-gray-900">${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-2 mb-6 pb-6 border-b border-gray-200">
            {selectedSale.cashAmount !== undefined && selectedSale.cashAmount > 0 && (
              <div className="flex justify-between text-gray-700">
                <span>Cash Payment:</span>
                <span>${selectedSale.cashAmount.toFixed(2)}</span>
              </div>
            )}
            {selectedSale.onlineAmount !== undefined && selectedSale.onlineAmount > 0 && (
              <div className="flex justify-between text-gray-700">
                <span>Online Payment:</span>
                <span>${selectedSale.onlineAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-900 pt-2">
              <span>Total Amount:</span>
              <span>${selectedSale.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleDownloadPDF}
              className="flex-1 bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-900 transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download PDF
            </button>
            <button
              onClick={handlePrintBill}
              className="flex-1 bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
            >
              <Printer className="w-5 h-5" />
              Print Bill
            </button>
          </div>
        </div>
      </div>
    );
  }

  // List View
  return (
    <div>
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-gray-900">Sale History</h2>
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
          <div className="text-gray-600 mb-1">Total Sales</div>
          <div className="text-gray-900">{filteredSales.length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="text-gray-600 mb-1">Total Revenue</div>
          <div className="text-gray-900">${totalRevenue.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="text-gray-600 mb-1">Average Sale</div>
          <div className="text-gray-900">
            ${filteredSales.length > 0 ? (totalRevenue / filteredSales.length).toFixed(2) : '0.00'}
          </div>
        </div>
      </div>

      {/* Sales List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
        <table className="w-full">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-gray-700">Date & Time</th>
              <th className="px-6 py-3 text-left text-gray-700">Type</th>
              <th className="px-6 py-3 text-left text-gray-700">Table/Customer</th>
              <th className="px-6 py-3 text-left text-gray-700">Items</th>
              <th className="px-6 py-3 text-left text-gray-700">Total</th>
              {isLoggedIn && <th className="px-6 py-3 text-left text-gray-700">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredSales.map((sale, index) => (
              <tr 
                key={sale.id} 
                className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} cursor-pointer hover:bg-gray-100 transition-colors`}
                onClick={() => setSelectedSale(sale)}
              >
                <td className="px-6 py-4 text-gray-900">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <div>
                      <div>{sale.timestamp.toLocaleDateString()}</div>
                      <div className="text-sm text-gray-600">{sale.timestamp.toLocaleTimeString()}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-700">
                  {sale.type === 'table' ? '🪑 Table' : '👤 Customer'}
                </td>
                <td className="px-6 py-4 text-gray-900">{sale.customerName || sale.identifier}</td>
                <td className="px-6 py-4 text-gray-700">
                  {sale.items.map(item => `${item.name} (${item.quantity})`).join(', ')}
                </td>
                <td className="px-6 py-4 text-gray-900">${sale.total.toFixed(2)}</td>
                {isLoggedIn && (
                  <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => handleDelete(sale.id)}
                      className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {filteredSales.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No sales found for the selected period
          </div>
        )}
      </div>
    </div>
  );
}
