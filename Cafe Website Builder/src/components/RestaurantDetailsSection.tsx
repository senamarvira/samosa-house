import { useState } from 'react';
import { Upload, ImageIcon } from 'lucide-react';

interface RestaurantDetails {
  name: string;
  address: string;
  mobile: string;
  logo: string;
  qr: string;
}

interface RestaurantDetailsSectionProps {
  isLoggedIn: boolean;
}

export function RestaurantDetailsSection({ isLoggedIn }: RestaurantDetailsSectionProps) {
  const [details, setDetails] = useState<RestaurantDetails>({
    name: 'Samosa House and Chinese',
    address: '123 Main Street, City, State 12345',
    mobile: '+1 (555) 123-4567',
    logo: '',
    qr: '',
  });

  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState<RestaurantDetails>(details);

  const handleImageUpload = (field: 'logo' | 'qr', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, [field]: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setDetails(formData);
    setEditMode(false);
    
    // Show toast message
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in';
    toast.textContent = 'Successfully updated!';
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add('animate-fade-out');
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 2000);
  };

  const handleCancel = () => {
    setFormData(details);
    setEditMode(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-gray-900">Restaurant Details</h2>
        {isLoggedIn && !editMode && (
          <button
            onClick={() => setEditMode(true)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors"
          >
            Edit Details
          </button>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200 max-w-3xl mx-auto">
        {editMode && isLoggedIn ? (
          <form onSubmit={handleUpdate} className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2">Restaurant Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Address</label>
              <textarea
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Mobile Number</label>
              <input
                type="tel"
                required
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Logo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload('logo', e)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                />
                {formData.logo && (
                  <div className="mt-3 flex justify-center">
                    <img src={formData.logo} alt="Logo" className="w-32 h-32 object-cover rounded-lg border border-gray-300" />
                  </div>
                )}
                {!formData.logo && (
                  <div className="mt-3 flex justify-center">
                    <div className="w-32 h-32 bg-gray-100 rounded-lg border border-gray-300 flex items-center justify-center">
                      <ImageIcon className="w-12 h-12 text-gray-400" />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-gray-700 mb-2">QR Code</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload('qr', e)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                />
                {formData.qr && (
                  <div className="mt-3 flex justify-center">
                    <img src={formData.qr} alt="QR Code" className="w-32 h-32 object-cover rounded-lg border border-gray-300" />
                  </div>
                )}
                {!formData.qr && (
                  <div className="mt-3 flex justify-center">
                    <div className="w-32 h-32 bg-gray-100 rounded-lg border border-gray-300 flex items-center justify-center">
                      <ImageIcon className="w-12 h-12 text-gray-400" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-900 transition-colors"
              >
                Update Details
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="text-center mb-8">
              {details.logo ? (
                <img src={details.logo} alt="Restaurant Logo" className="w-32 h-32 object-cover rounded-lg mx-auto mb-4 border border-gray-300" />
              ) : (
                <div className="w-32 h-32 bg-gray-100 rounded-lg mx-auto mb-4 border border-gray-300 flex items-center justify-center">
                  <ImageIcon className="w-16 h-16 text-gray-400" />
                </div>
              )}
              <h3 className="text-gray-900">{details.name}</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <div className="text-gray-600 mb-2">Address</div>
                  <div className="text-gray-900 whitespace-pre-line">{details.address}</div>
                </div>

                <div>
                  <div className="text-gray-600 mb-2">Mobile Number</div>
                  <div className="text-gray-900">{details.mobile}</div>
                </div>
              </div>

              <div>
                <div className="text-gray-600 mb-2">QR Code</div>
                {details.qr ? (
                  <img src={details.qr} alt="QR Code" className="w-48 h-48 object-cover rounded-lg border border-gray-300" />
                ) : (
                  <div className="w-48 h-48 bg-gray-100 rounded-lg border border-gray-300 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <ImageIcon className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                      <div className="text-sm">No QR code uploaded</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
