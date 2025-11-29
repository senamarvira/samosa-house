import { useState } from 'react';
import { Plus, Minus, Trash2, Users, Grid3x3, ArrowLeft, Coffee, UtensilsCrossed, Cake, Cookie, Search } from 'lucide-react';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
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

const MENU_ITEMS = [
  { id: '1', name: 'Espresso', price: 3.5, category: 'Beverages', image: '' },
  { id: '2', name: 'Cappuccino', price: 4.5, category: 'Beverages', image: '' },
  { id: '3', name: 'Latte', price: 4.5, category: 'Beverages', image: '' },
  { id: '4', name: 'Americano', price: 3.0, category: 'Beverages', image: '' },
  { id: '5', name: 'Mocha', price: 5.0, category: 'Beverages', image: '' },
  { id: '6', name: 'Croissant', price: 3.0, category: 'Food', image: '' },
  { id: '7', name: 'Sandwich', price: 6.5, category: 'Food', image: '' },
  { id: '8', name: 'Bagel', price: 4.0, category: 'Food', image: '' },
  { id: '9', name: 'Pasta', price: 8.5, category: 'Food', image: '' },
  { id: '10', name: 'Cheesecake', price: 5.5, category: 'Desserts', image: '' },
  { id: '11', name: 'Brownie', price: 4.0, category: 'Desserts', image: '' },
  { id: '12', name: 'Tiramisu', price: 6.0, category: 'Desserts', image: '' },
  { id: '13', name: 'Cookies', price: 2.5, category: 'Snacks', image: '' },
  { id: '14', name: 'Muffin', price: 3.5, category: 'Snacks', image: '' },
  { id: '15', name: 'Chips', price: 2.0, category: 'Snacks', image: '' },
];

const CATEGORIES = [
  { name: 'Beverages', icon: Coffee, color: 'bg-gray-700' },
  { name: 'Food', icon: UtensilsCrossed, color: 'bg-gray-600' },
  { name: 'Desserts', icon: Cake, color: 'bg-gray-800' },
  { name: 'Snacks', icon: Cookie, color: 'bg-gray-500' },
];

type ViewMode = 'list' | 'newSale' | 'billDetail' | 'addMoreItems';

interface ActiveOrder extends Sale {
  status: 'active' | 'completed';
}

export function SaleSection() {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [activeOrders, setActiveOrders] = useState<ActiveOrder[]>([]);
  const [completedSales, setCompletedSales] = useState<Sale[]>([]);
  const [currentOrder, setCurrentOrder] = useState<OrderItem[]>([]);
  const [orderType, setOrderType] = useState<'table' | 'customer'>('table');
  const [identifier, setIdentifier] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<ActiveOrder | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSettleModal, setShowSettleModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [cashAmount, setCashAmount] = useState('');
  const [onlineAmount, setOnlineAmount] = useState('');

  const addItemToOrder = (item: typeof MENU_ITEMS[0]) => {
    const existingItem = currentOrder.find(i => i.id === item.id);
    if (existingItem) {
      setCurrentOrder(currentOrder.map(i =>
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      setCurrentOrder([...currentOrder, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (itemId: string, change: number) => {
    setCurrentOrder(currentOrder.map(item =>
      item.id === itemId
        ? { ...item, quantity: Math.max(0, item.quantity + change) }
        : item
    ).filter(item => item.quantity > 0));
  };

  const removeItem = (itemId: string) => {
    setCurrentOrder(currentOrder.filter(item => item.id !== itemId));
  };

  const calculateTotal = (items: OrderItem[]) => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const printKOT = () => {
    if (!identifier || currentOrder.length === 0) return;

    const existingOrderIndex = activeOrders.findIndex(
      order => order.identifier === identifier && order.type === orderType
    );

    if (existingOrderIndex >= 0) {
      // Update existing order
      const updatedOrders = [...activeOrders];
      updatedOrders[existingOrderIndex] = {
        ...updatedOrders[existingOrderIndex],
        items: currentOrder,
        total: calculateTotal(currentOrder),
      };
      setActiveOrders(updatedOrders);
    } else {
      // Create new order
      const newOrder: ActiveOrder = {
        id: Date.now().toString(),
        type: orderType,
        identifier,
        items: currentOrder,
        total: calculateTotal(currentOrder),
        timestamp: new Date(),
        status: 'active',
      };
      setActiveOrders([...activeOrders, newOrder]);
    }

    alert('KOT Printed!');
  };

  const openBillDetail = (order: ActiveOrder) => {
    setSelectedOrder(order);
    setCurrentOrder([...order.items]);
    setIdentifier(order.identifier);
    setOrderType(order.type);
    setCustomerName(order.customerName || '');
    setViewMode('billDetail');
  };

  const settleBill = () => {
    if (!selectedOrder) return;

    const totalBill = calculateTotal(currentOrder);
    const cash = Number(cashAmount) || 0;
    const online = Number(onlineAmount) || 0;

    if (cash + online !== totalBill) {
      alert('Payment amounts must equal total bill amount');
      return;
    }

    const completedSale: Sale = {
      ...selectedOrder,
      items: currentOrder,
      total: totalBill,
      customerName: customerName || selectedOrder.identifier,
      cashAmount: cash,
      onlineAmount: online,
    };

    setCompletedSales([...completedSales, completedSale]);
    setActiveOrders(activeOrders.filter(order => order.id !== selectedOrder.id));
    
    setShowSettleModal(false);
    setSelectedOrder(null);
    setCurrentOrder([]);
    setIdentifier('');
    setCustomerName('');
    setCashAmount('');
    setOnlineAmount('');
    setViewMode('list');
    
    alert('Bill settled successfully!');
  };

  const getCategoryItems = () => {
    const items = MENU_ITEMS.filter(item => item.category === selectedCategory);
    if (!searchQuery) return items;
    return items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  // List View - Main screen showing active orders
  if (viewMode === 'list') {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <h2 className="text-gray-900">Active Orders</h2>
          <button
            onClick={() => {
              setViewMode('newSale');
              setCurrentOrder([]);
              setIdentifier('');
              setOrderType('table');
            }}
            className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            New Sale
          </button>
        </div>

        {activeOrders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center border border-gray-200">
            <Grid3x3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No active orders</p>
            <p className="text-gray-400 text-sm mt-2">Click "New Sale" to start taking orders</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeOrders.map(order => (
              <div
                key={order.id}
                onClick={() => openBillDetail(order)}
                className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {order.type === 'table' ? <Grid3x3 className="w-5 h-5 text-gray-600" /> : <Users className="w-5 h-5 text-gray-600" />}
                      <span className="text-gray-900">{order.identifier}</span>
                    </div>
                    <div className="text-gray-600 text-sm">
                      {order.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                  <div className="text-gray-900">${order.total.toFixed(2)}</div>
                </div>
                <div className="space-y-1">
                  {order.items.map(item => (
                    <div key={item.id} className="text-gray-700 text-sm">
                      {item.name} × {item.quantity}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Bill Detail View - Manage active order
  if (viewMode === 'billDetail' && selectedOrder) {
    const totalBill = calculateTotal(currentOrder);

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Order Details */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => {
                setViewMode('list');
                setSelectedOrder(null);
                setCurrentOrder([]);
              }}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h3 className="text-gray-900">{selectedOrder.identifier}</h3>
              <p className="text-gray-600 text-sm">Order Management</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h4 className="text-gray-900 mb-4">Order Items</h4>
            {currentOrder.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No items in order</p>
            ) : (
              <div className="space-y-3">
                {currentOrder.map(item => (
                  <div key={item.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                    <div className="flex-1">
                      <div className="text-gray-900">{item.name}</div>
                      <div className="text-gray-600 text-sm">${item.price.toFixed(2)} each</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                      >
                        <Minus className="w-4 h-4 text-gray-700" />
                      </button>
                      <span className="text-gray-900 w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                      >
                        <Plus className="w-4 h-4 text-gray-700" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1 hover:bg-red-100 rounded transition-colors ml-2"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                      <div className="text-gray-900 w-20 text-right">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-700">Total:</span>
                <span className="text-gray-900">${totalBill.toFixed(2)}</span>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => setViewMode('addMoreItems')}
                  className="w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Add More Items
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={printKOT}
                    className="bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-900 transition-colors"
                  >
                    Print KOT
                  </button>
                  <button
                    onClick={() => setShowSettleModal(true)}
                    className="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Settle Bill
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Empty for now */}
        <div></div>
      </div>
    );
  }

  // Add More Items View
  if (viewMode === 'addMoreItems') {
    const categoryItems = getCategoryItems();

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Category Selection */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setViewMode('billDetail')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h3 className="text-gray-900">Add More Items</h3>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h4 className="text-gray-900 mb-4">Categories</h4>
            <div className="grid grid-cols-2 gap-3">
              {CATEGORIES.map(category => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.name}
                    onClick={() => {
                      setSelectedCategory(category.name);
                      setSearchQuery('');
                    }}
                    className={`${category.color} text-white p-4 rounded-lg hover:opacity-90 transition-opacity flex flex-col items-center gap-2`}
                  >
                    <Icon className="w-8 h-8" />
                    <span>{category.name}</span>
                  </button>
                );
              })}
            </div>

            {selectedCategory && (
              <div className="mt-6">
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search items..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  />
                </div>

                <h4 className="text-gray-900 mb-3">{selectedCategory}</h4>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {categoryItems.map(item => (
                    <button
                      key={item.id}
                      onClick={() => addItemToOrder(item)}
                      className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left"
                    >
                      <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded" />
                        ) : (
                          <Coffee className="w-6 h-6 text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-gray-900">{item.name}</div>
                        <div className="text-gray-600 text-sm">${item.price.toFixed(2)}</div>
                      </div>
                      <Plus className="w-5 h-5 text-gray-600" />
                    </button>
                  ))}
                  {categoryItems.length === 0 && (
                    <p className="text-gray-500 text-center py-4">No items found</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Current Order */}
        <div>
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h4 className="text-gray-900 mb-4">Current Order</h4>
            {currentOrder.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No items added yet</p>
            ) : (
              <>
                <div className="space-y-2 mb-6 max-h-96 overflow-y-auto">
                  {currentOrder.map(item => (
                    <div key={item.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                      <div>
                        <div className="text-gray-900">{item.name}</div>
                        <div className="text-gray-600 text-sm">
                          ${item.price.toFixed(2)} × {item.quantity}
                        </div>
                      </div>
                      <div className="text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-700">Total:</span>
                    <span className="text-gray-900">${calculateTotal(currentOrder).toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => setViewMode('billDetail')}
                    className="w-full bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-900 transition-colors"
                  >
                    Done Adding Items
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // New Sale View - Initial order creation
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left Column - New Order */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setViewMode('list')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h3 className="text-gray-900">New Sale</h3>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
          <h4 className="text-gray-900 mb-4">Order Type</h4>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              onClick={() => setOrderType('table')}
              className={`p-4 rounded-lg border-2 transition-colors ${
                orderType === 'table'
                  ? 'border-gray-800 bg-gray-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Grid3x3 className="w-6 h-6 text-gray-700 mx-auto mb-2" />
              <div className="text-gray-900 text-sm">Table</div>
            </button>
            <button
              onClick={() => setOrderType('customer')}
              className={`p-4 rounded-lg border-2 transition-colors ${
                orderType === 'customer'
                  ? 'border-gray-800 bg-gray-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Users className="w-6 h-6 text-gray-700 mx-auto mb-2" />
              <div className="text-gray-900 text-sm">Customer</div>
            </button>
          </div>

          <div>
            <label className="block text-gray-700 mb-2">
              {orderType === 'table' ? 'Table Number' : 'Customer Name'}
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={orderType === 'table' ? 'e.g., Table 5' : 'e.g., John Doe'}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h4 className="text-gray-900 mb-4">Select Category</h4>
          <div className="grid grid-cols-2 gap-3">
            {CATEGORIES.map(category => {
              const Icon = category.icon;
              return (
                <button
                  key={category.name}
                  onClick={() => {
                    setSelectedCategory(category.name);
                    setSearchQuery('');
                  }}
                  className={`${category.color} text-white p-4 rounded-lg hover:opacity-90 transition-opacity flex flex-col items-center gap-2`}
                >
                  <Icon className="w-8 h-8" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>

          {selectedCategory && (
            <div className="mt-6">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search items..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                />
              </div>

              <h4 className="text-gray-900 mb-3">{selectedCategory}</h4>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {getCategoryItems().map(item => (
                  <button
                    key={item.id}
                    onClick={() => addItemToOrder(item)}
                    className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left"
                  >
                    <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded" />
                      ) : (
                        <Coffee className="w-6 h-6 text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="text-gray-900">{item.name}</div>
                      <div className="text-gray-600 text-sm">${item.price.toFixed(2)}</div>
                    </div>
                    <Plus className="w-5 h-5 text-gray-600" />
                  </button>
                ))}
                {getCategoryItems().length === 0 && (
                  <p className="text-gray-500 text-center py-4">No items found</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Column - Current Order */}
      <div>
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 sticky top-6">
          <h4 className="text-gray-900 mb-4">Current Order</h4>
          {currentOrder.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No items added yet</p>
          ) : (
            <>
              <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
                {currentOrder.map(item => (
                  <div key={item.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                    <div className="flex-1">
                      <div className="text-gray-900">{item.name}</div>
                      <div className="text-gray-600 text-sm">${item.price.toFixed(2)} each</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                      >
                        <Minus className="w-4 h-4 text-gray-700" />
                      </button>
                      <span className="text-gray-900 w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-gray-200 rounded transition-colors"
                      >
                        <Plus className="w-4 h-4 text-gray-700" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1 hover:bg-red-100 rounded transition-colors ml-2"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                    <div className="text-gray-900 ml-3 w-20 text-right">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-700">Total:</span>
                  <span className="text-gray-900">${calculateTotal(currentOrder).toFixed(2)}</span>
                </div>
                <button
                  onClick={printKOT}
                  disabled={!identifier}
                  className="w-full bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-900 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Print KOT
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Settle Bill Modal */}
      {showSettleModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h3 className="text-gray-900 mb-4">Settle Bill</h3>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-gray-700 mb-2">Customer Name (Optional)</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={selectedOrder.identifier}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                />
              </div>
              <div>
                <div className="text-gray-700 mb-2">Total Bill: ${calculateTotal(currentOrder).toFixed(2)}</div>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Cash Amount ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={cashAmount}
                  onChange={(e) => setCashAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Online Amount ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={onlineAmount}
                  onChange={(e) => setOnlineAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                />
              </div>
              {(cashAmount || onlineAmount) && (
                <div className="bg-gray-100 p-3 rounded-lg">
                  <div className="text-gray-700 text-sm">
                    Total Entered: ${((Number(cashAmount) || 0) + (Number(onlineAmount) || 0)).toFixed(2)}
                  </div>
                </div>
              )}
            </div>
            <div className="flex gap-3">
              <button
                onClick={settleBill}
                className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Confirm Settlement
              </button>
              <button
                onClick={() => {
                  setShowSettleModal(false);
                  setCashAmount('');
                  setOnlineAmount('');
                  setCustomerName('');
                }}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
