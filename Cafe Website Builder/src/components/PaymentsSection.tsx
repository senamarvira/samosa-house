import { useState } from 'react';
import { Plus, Trash2, Calendar, Search } from 'lucide-react';

interface Payment {
  id: string;
  date: string;
  time: string;
  from: string;
  to: string;
  cash: number;
  online: number;
  totalAmount: number;
}

export function PaymentsSection() {
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [payments, setPayments] = useState<Payment[]>([
    {
      id: '1',
      date: '2025-11-27',
      time: '18:30',
      from: 'Sales',
      to: 'Bank Account',
      cash: 500,
      online: 750,
      totalAmount: 1250,
    },
    {
      id: '2',
      date: '2025-11-26',
      time: '20:00',
      from: 'Sales',
      to: 'Cash Register',
      cash: 800,
      online: 450,
      totalAmount: 1250,
    },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [filterPeriod, setFilterPeriod] = useState<FilterPeriod>('month');
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    from: '',
    to: '',
    cash: '',
    online: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cash = Number(formData.cash);
    const online = Number(formData.online);
    const newPayment: Payment = {
      id: Date.now().toString(),
      date: formData.date,
      time: formData.time,
      from: formData.from,
      to: formData.to,
      cash,
      online,
      totalAmount: cash + online,
    };
    setPayments([newPayment, ...payments]);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
      from: '',
      to: '',
      cash: '',
      online: '',
    });
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    setPayments(payments.filter(payment => payment.id !== id));
  };

  const getFilteredPayments = () => {
    return payments.filter(payment => {
      const paymentDate = new Date(payment.date);
      
      // Apply search filter
      if (searchQuery && !payment.from.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Apply date filters only if values are selected
      if (selectedMonth !== null && selectedYear !== null) {
        return paymentDate.getMonth() + 1 === selectedMonth && 
               paymentDate.getFullYear() === selectedYear;
      }
      
      if (selectedYear !== null && selectedMonth === null) {
        return paymentDate.getFullYear() === selectedYear;
      }
      
      return true;
    });
  };

  const filteredPayments = getFilteredPayments();
  const totalCash = filteredPayments.reduce((sum, p) => sum + p.cash, 0);
  const totalOnline = filteredPayments.reduce((sum, p) => sum + p.online, 0);
  const totalAmount = filteredPayments.reduce((sum, p) => sum + p.totalAmount, 0);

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
          <h2 className="text-gray-900">Payments</h2>
          <button
            onClick={() => setIsAdding(true)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Payment
          </button>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by sender name..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedMonth ?? ''}
            onChange={(e) => setSelectedMonth(e.target.value ? Number(e.target.value) : null)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          >
            <option value="">All Months</option>
            {months.map(month => (
              <option key={month.value} value={month.value}>
                {month.label}
              </option>
            ))}
          </select>
          <select
            value={selectedYear ?? ''}
            onChange={(e) => setSelectedYear(e.target.value ? Number(e.target.value) : null)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          >
            <option value="">All Years</option>
            {years.map(year => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="text-gray-600 mb-1">Total Payments</div>
          <div className="text-gray-900">{filteredPayments.length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="text-gray-600 mb-1">Total Cash</div>
          <div className="text-gray-900">${totalCash.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="text-gray-600 mb-1">Total Online</div>
          <div className="text-gray-900">${totalOnline.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="text-gray-600 mb-1">Total Amount</div>
          <div className="text-gray-900">${totalAmount.toFixed(2)}</div>
        </div>
      </div>

      {/* Add Payment Form */}
      {isAdding && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
          <h3 className="text-gray-900 mb-4">New Payment</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Time</label>
                <input
                  type="time"
                  required
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">From</label>
                <input
                  type="text"
                  required
                  value={formData.from}
                  onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="e.g., Sales"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">To</label>
                <input
                  type="text"
                  required
                  value={formData.to}
                  onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="e.g., Bank Account"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Cash ($)</label>
                <input
                  type="number"
                  required
                  step="0.01"
                  min="0"
                  value={formData.cash}
                  onChange={(e) => setFormData({ ...formData, cash: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Online ($)</label>
                <input
                  type="number"
                  required
                  step="0.01"
                  min="0"
                  value={formData.online}
                  onChange={(e) => setFormData({ ...formData, online: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>
            </div>
            {formData.cash && formData.online && (
              <div className="bg-gray-100 p-4 rounded-lg border border-gray-300">
                <div className="text-gray-700">
                  Total Amount: 
                  <span className="text-gray-900 ml-2">
                    ${(Number(formData.cash) + Number(formData.online)).toFixed(2)}
                  </span>
                </div>
              </div>
            )}
            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-900 transition-colors"
              >
                Add Payment
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAdding(false);
                  setFormData({
                    date: new Date().toISOString().split('T')[0],
                    time: new Date().toTimeString().slice(0, 5),
                    from: '',
                    to: '',
                    cash: '',
                    online: '',
                  });
                }}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Payments Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
        <table className="w-full">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-gray-700">Date & Time</th>
              <th className="px-6 py-3 text-left text-gray-700">From</th>
              <th className="px-6 py-3 text-left text-gray-700">To</th>
              <th className="px-6 py-3 text-left text-gray-700">Cash</th>
              <th className="px-6 py-3 text-left text-gray-700">Online</th>
              <th className="px-6 py-3 text-left text-gray-700">Total Amount</th>
              <th className="px-6 py-3 text-left text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map((payment, index) => (
              <tr key={payment.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-gray-900">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <div>
                      <div>{new Date(payment.date).toLocaleDateString()}</div>
                      <div className="text-sm text-gray-600">{payment.time}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-900">{payment.from}</td>
                <td className="px-6 py-4 text-gray-900">{payment.to}</td>
                <td className="px-6 py-4 text-gray-900">${payment.cash.toFixed(2)}</td>
                <td className="px-6 py-4 text-gray-900">${payment.online.toFixed(2)}</td>
                <td className="px-6 py-4 text-gray-900">${payment.totalAmount.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleDelete(payment.id)}
                    className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredPayments.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No payments found for the selected period
          </div>
        )}
      </div>
    </div>
  );
}
