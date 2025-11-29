import { useState } from 'react';
import { SaleSection } from './components/SaleSection';
import { SaleHistorySection } from './components/SaleHistorySection';
import { PurchaseSection } from './components/PurchaseSection';
import { ItemsSection } from './components/ItemsSection';
import { PaymentsSection } from './components/PaymentsSection';
import { RestaurantDetailsSection } from './components/RestaurantDetailsSection';
import { Coffee } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'sale' | 'saleHistory' | 'purchase' | 'inventory' | 'payments' | 'restaurant'>('sale');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);

  const ADMIN_PASSWORD = 'admin123'; // In production, this should be secured properly

  const handleLogin = () => {
    if (loginPassword === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setShowLoginModal(false);
      setLoginPassword('');
    } else {
      alert('Incorrect password');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab('sale');
  };

  const handleProtectedTabClick = (tab: typeof activeTab) => {
    if (['purchase', 'payments'].includes(tab) && !isLoggedIn) {
      setShowLoginModal(true);
    } else {
      setActiveTab(tab);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between relative">
            <div className="flex items-center gap-3">
              <div className="bg-gray-800 p-2 rounded-lg">
                <Coffee className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-gray-900">Cafe Management System</h1>
              </div>
            </div>
            <div className="absolute left-1/2 transform -translate-x-1/2">
              <h2 className="text-gray-800">Samosa House and Chinese</h2>
            </div>
            <div>
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab('sale')}
              className={`py-4 px-2 border-b-2 transition-colors ${
                activeTab === 'sale'
                  ? 'border-gray-800 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Sale
            </button>
            <button
              onClick={() => setActiveTab('saleHistory')}
              className={`py-4 px-2 border-b-2 transition-colors ${
                activeTab === 'saleHistory'
                  ? 'border-gray-800 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Sale History
            </button>
            <button
              onClick={() => handleProtectedTabClick('purchase')}
              className={`py-4 px-2 border-b-2 transition-colors ${
                activeTab === 'purchase'
                  ? 'border-gray-800 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Purchase
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`py-4 px-2 border-b-2 transition-colors ${
                activeTab === 'inventory'
                  ? 'border-gray-800 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Inventory
            </button>
            <button
              onClick={() => handleProtectedTabClick('payments')}
              className={`py-4 px-2 border-b-2 transition-colors ${
                activeTab === 'payments'
                  ? 'border-gray-800 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Payments
            </button>
            <button
              onClick={() => setActiveTab('restaurant')}
              className={`py-4 px-2 border-b-2 transition-colors ${
                activeTab === 'restaurant'
                  ? 'border-gray-800 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Restaurant Details
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'sale' && <SaleSection />}
        {activeTab === 'saleHistory' && <SaleHistorySection isLoggedIn={isLoggedIn} />}
        {activeTab === 'purchase' && isLoggedIn && <PurchaseSection />}
        {activeTab === 'inventory' && <ItemsSection isLoggedIn={isLoggedIn} />}
        {activeTab === 'payments' && isLoggedIn && <PaymentsSection />}
        {activeTab === 'restaurant' && <RestaurantDetailsSection isLoggedIn={isLoggedIn} />}
      </main>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-gray-900 mb-4">Admin Login</h2>
            <p className="text-gray-600 mb-6">Please enter your password to access this section</p>
            <input
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent mb-4"
              placeholder="Enter password"
              autoFocus
            />
            <div className="flex gap-3">
              <button
                onClick={handleLogin}
                className="flex-1 bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-900 transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setShowLoginModal(false);
                  setLoginPassword('');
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
