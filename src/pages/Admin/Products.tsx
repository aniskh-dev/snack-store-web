import React, { useEffect, useState } from 'react';
import { ProductService } from '../../services/api';
import { Product, PriceData } from '../../types';
import { Plus, Edit2, Trash2, X, Save, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Snacks',
    imageUrl: '',
    sizes: {
      S: { sellingPrice: 0, costPrice: 0 },
      M: { sellingPrice: 0, costPrice: 0 },
      L: { sellingPrice: 0, costPrice: 0 }
    } as any
  });

  const loadProducts = async () => {
    const data = await ProductService.getAll();
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => { loadProducts(); }, []);

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description,
        category: product.category,
        imageUrl: product.imageUrl,
        sizes: { ...product.sizes }
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        description: '',
        category: 'Snacks',
        imageUrl: '',
        sizes: {
          S: { sellingPrice: 0, costPrice: 0 },
          M: { sellingPrice: 0, costPrice: 0 },
          L: { sellingPrice: 0, costPrice: 0 }
        }
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Filter out inactive sizes (0 price)
    const activeSizes: any = {};
    Object.entries(formData.sizes).forEach(([size, data]: [string, any]) => {
      if (data.sellingPrice > 0) activeSizes[size] = data;
    });

    const finalData = { ...formData, sizes: activeSizes };

    if (editingProduct) {
      await ProductService.update(editingProduct.id, finalData);
    } else {
      await ProductService.add(finalData as any);
    }
    
    setIsModalOpen(false);
    loadProducts();
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await ProductService.delete(id);
      loadProducts();
    }
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-5xl italic mb-2">PRODUCT INVENTORY</h1>
          <p className="text-gray-500 font-black uppercase tracking-widest text-xs">Manage your wholesale catalog and stock levels</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn-primary px-8">
          <Plus size={22} strokeWidth={3} /> Add New Product
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map(product => (
          <div key={product.id} className="card geometric-border p-6 flex flex-col group hover:-translate-x-1 hover:-translate-y-1 transition-all">
            <div className="flex gap-6 mb-8">
              <div className="w-24 h-24 bg-gray-100 border-2 border-brand-dark flex-shrink-0 overflow-hidden relative group-hover:rotate-1 transition-all">
                <img 
                  src={product.imageUrl || 'https://placehold.co/100x100/FF4D00/white?text=Snack'} 
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all" 
                  alt={product.name} 
                />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-black italic text-xl leading-none italic uppercase">{product.name}</h3>
                  <div className="flex gap-1">
                    <button onClick={() => handleOpenModal(product)} className="p-2 text-gray-400 hover:text-brand-orange">
                      <Edit2 size={18} strokeWidth={3} />
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="p-2 text-gray-400 hover:text-brand-dark">
                      <Trash2 size={18} strokeWidth={3} />
                    </button>
                  </div>
                </div>
                <span className="inline-block bg-brand-yellow text-brand-dark px-3 py-1 font-black text-[10px] uppercase tracking-widest border border-brand-dark shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] leading-none">
                  {product.category}
                </span>
              </div>
            </div>
            
            <div className="space-y-4 mt-auto">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none border-b border-brand-dark/10 pb-2">Sizes & Pricing Control</p>
              <div className="grid grid-cols-3 gap-3">
                {Object.entries(product.sizes).map(([size, p]: [string, any]) => (
                  <div key={size} className="bg-brand-creme border-2 border-brand-dark p-3 text-center shadow-[4px_4px_0px_0px_rgba(26,26,26,0.05)]">
                    <div className="text-[10px] font-black text-brand-orange uppercase leading-none mb-1">{size}</div>
                    <div className="text-sm font-black text-brand-dark">{p.sellingPrice} DA</div>
                    <div className="text-[9px] text-gray-400 font-bold">COST: {p.costPrice}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-brand-dark/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <h2 className="text-2xl">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400 hover:text-brand-dark transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 grid gap-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-500 ml-1">Product Name</label>
                      <input 
                        required
                        type="text" 
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-100 font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-500 ml-1">Category</label>
                      <input 
                        required
                        type="text" 
                        value={formData.category}
                        onChange={e => setFormData({...formData, category: e.target.value})}
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-100 font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-500 ml-1">Image URL</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={formData.imageUrl}
                          onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                          placeholder="https://..."
                          className="flex-grow px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-100 font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-500 ml-1">Description</label>
                      <textarea 
                        rows={4}
                        value={formData.description}
                        onChange={e => setFormData({...formData, description: e.target.value})}
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-100 font-medium resize-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-6 bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                  <h4 className="text-lg font-bold text-brand-dark mb-4">Pricing & Sizes (DA)</h4>
                  {(['S', 'M', 'L'] as const).map(size => (
                    <div key={size} className="grid grid-cols-5 gap-4 items-center">
                      <div className="col-span-1">
                        <span className="w-10 h-10 bg-brand-red text-white font-bold flex items-center justify-center rounded-xl shadow-sm">
                          {size}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Selling Price</label>
                        <input 
                          type="number"
                          placeholder="Selling"
                          value={formData.sizes[size]?.sellingPrice || ''}
                          onChange={e => setFormData({
                            ...formData,
                            sizes: {
                              ...formData.sizes,
                              [size]: { ...formData.sizes[size], sellingPrice: Number(e.target.value) }
                            }
                          })}
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-100 font-bold"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Cost Price</label>
                        <input 
                          type="number"
                          placeholder="Cost"
                          value={formData.sizes[size]?.costPrice || ''}
                          onChange={e => setFormData({
                            ...formData,
                            sizes: {
                              ...formData.sizes,
                              [size]: { ...formData.sizes[size], costPrice: Number(e.target.value) }
                            }
                          })}
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-100 font-bold"
                        />
                      </div>
                    </div>
                  ))}
                  <p className="text-[10px] text-gray-400 font-medium italic mt-2">* Sets of 0 price will be hidden from storefront.</p>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 px-6 rounded-2xl font-bold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all">
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 btn-primary py-4">
                    <Save size={20} /> {editingProduct ? 'Save Changes' : 'Create Product'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminProducts;
