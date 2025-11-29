import { useState } from 'react';
import { Plus, Edit2, Trash2, Search, ImageIcon } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: string;
  image?: string;
}

interface ItemsSectionProps {
  isLoggedIn: boolean;
}

export function ItemsSection({ isLoggedIn }: ItemsSectionProps) {
  const [categories, setCategories] = useState(['Beverages', 'Food', 'Desserts', 'Snacks']);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [items, setItems] = useState<MenuItem[]>([
    { id: '1', name: 'Espresso', price: 3.5, category: 'Beverages', quantity: '50 cups', image: '' },
    { id: '2', name: 'Cappuccino', price: 4.5, category: 'Beverages', quantity: '40 cups', image: '' },
    { id: '3', name: 'Latte', price: 4.5, category: 'Beverages', quantity: '45 cups', image: '' },
    { id: '4', name: 'Croissant', price: 3.0, category: 'Food', quantity: '30 pieces', image: '' },
    { id: '5', name: 'Sandwich', price: 6.5, category: 'Food', quantity: '25 pieces', image: '' },
    { id: '6', name: 'Cheesecake', price: 5.5, category: 'Desserts', quantity: '15 slices', image: '' },
    { id: '7', name: 'Cookies', price: 2.5, category: 'Snacks', quantity: '100 pieces', image: '' },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: categories[0],
    price: '',
    quantity: '',
    image: '',
  });
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setItems(items.map(item =>
        item.id === editingId
          ? {
              ...item,
              name: formData.name,
              category: formData.category,
              price: Number(formData.price),
              quantity: formData.quantity,
              image: formData.image,
            }
          : item
      ));
      setEditingId(null);
    } else {
      const newItem: MenuItem = {
        id: Date.now().toString(),
        name: formData.name,
        category: formData.category,
        price: Number(formData.price),
        quantity: formData.quantity,
        image: formData.image,
      };
      setItems([...items, newItem]);
    }
    setFormData({ name: '', category: categories[0], price: '', quantity: '', image: '' });
    setIsAdding(false);
  };

  const handleEdit = (item: MenuItem) => {
    setEditingId(item.id);
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price.toString(),
      quantity: item.quantity,
      image: item.image || '',
    });
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddCategory = () => {
    if (newCategoryName.trim() && !categories.includes(newCategoryName.trim())) {
      setCategories([...categories, newCategoryName.trim()]);
      setNewCategoryName('');
      setShowCategoryModal(false);
    }
  };

  const handleRemoveCategory = (category: string) => {
    if (confirm(`Are you sure you want to remove the category "${category}"? Items in this category will not be deleted.`)) {
      setCategories(categories.filter(c => c !== category));
    }
  };

  const getFilteredItems = () => {
    let filtered = items;
    
    if (selectedCategory) {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  };

  const filteredItems = getFilteredItems();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-gray-900">Inventory</h2>
        <div className="flex gap-3">
          {isLoggedIn && (
            <>
              <button
                onClick={() => setShowCategoryModal(true)}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Manage Categories
              </button>
              <button
                onClick={() => {
                  setIsAdding(true);
                  setEditingId(null);
                  setFormData({ name: '', category: categories[0], price: '', quantity: '', image: '' });
                }}
                className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Item
              </button>
            </>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search items..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Add/Edit Form */}
      {isAdding && isLoggedIn && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
          <h3 className="text-gray-900 mb-4">{editingId ? 'Edit Item' : 'Add New Item'}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Item Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="e.g., Cappuccino"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Price ($)</label>
                <input
                  type="number"
                  required
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Quantity</label>
                <input
                  type="text"
                  required
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="e.g., 50 cups, 30 pieces"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Item Image</label>
              <div className="flex items-center gap-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                />
                {formData.image && (
                  <img src={formData.image} alt="Preview" className="w-16 h-16 object-cover rounded-lg border border-gray-300" />
                )}
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-900 transition-colors"
              >
                {editingId ? 'Update Item' : 'Add Item'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAdding(false);
                  setEditingId(null);
                  setFormData({ name: '', category: categories[0], price: '', quantity: '', image: '' });
                }}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Items Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
        <table className="w-full">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-gray-700">Image</th>
              <th className="px-6 py-3 text-left text-gray-700">Name</th>
              <th className="px-6 py-3 text-left text-gray-700">Category</th>
              <th className="px-6 py-3 text-left text-gray-700">Price</th>
              <th className="px-6 py-3 text-left text-gray-700">Quantity</th>
              {isLoggedIn && <th className="px-6 py-3 text-left text-gray-700">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item, index) => (
              <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4">
                  <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded" />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-900">{item.name}</td>
                <td className="px-6 py-4 text-gray-700">{item.category}</td>
                <td className="px-6 py-4 text-gray-900">${item.price.toFixed(2)}</td>
                <td className="px-6 py-4 text-gray-900">{item.quantity}</td>
                {isLoggedIn && (
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {filteredItems.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            {searchQuery || selectedCategory ? 'No items found matching your search' : 'No items yet. Click "Add Item" to create one.'}
          </div>
        )}
      </div>

      {/* Category Management Modal */}
      {showCategoryModal && isLoggedIn && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h3 className="text-gray-900 mb-4">Manage Categories</h3>
            
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Add New Category</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCategory()}
                  placeholder="Category name"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                />
                <button
                  onClick={handleAddCategory}
                  className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors"
                >
                  Add
                </button>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Existing Categories</label>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {categories.map(category => (
                  <div key={category} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                    <span className="text-gray-900">{category}</span>
                    <button
                      onClick={() => handleRemoveCategory(category)}
                      className="text-red-600 hover:text-red-800 p-1 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setShowCategoryModal(false);
                setNewCategoryName('');
              }}
              className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
