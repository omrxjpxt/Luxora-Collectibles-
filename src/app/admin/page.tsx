"use client";

import React, { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function AdminPage() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "Sports Cars",
    description: "",
    scale: "1:18",
    stock: "10",
    material: "Diecast Metal",
    featured: false,
    bestSeller: false,
  });
  
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    setMessage("");

    try {
      let imageUrl = "";

      // 1. Upload image if provided
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
        const filePath = `products/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(filePath, file);

        if (uploadError) {
          throw uploadError;
        }

        // Get public URL
        const { data } = supabase.storage
          .from('product-images')
          .getPublicUrl(filePath);
          
        imageUrl = data.publicUrl;
      }

      // 2. Insert product record
      const productId = `p-${Date.now()}`;
      
      const { error: insertError } = await supabase
        .from('products')
        .insert({
          id: productId,
          name: formData.name,
          price: parseFloat(formData.price),
          category: formData.category,
          image: imageUrl, // Fallback if you want to allow empty: imageUrl || "https://placeholder..."
          description: formData.description,
          rating: 5.0,
          stock: parseInt(formData.stock, 10),
          scale: formData.scale,
          material: formData.material,
          featured: formData.featured,
          "bestSeller": formData.bestSeller,
        });

      if (insertError) {
        throw insertError;
      }

      setMessage("Product added successfully!");
      // Reset form
      setFormData({
        name: "",
        price: "",
        category: "Sports Cars",
        description: "",
        scale: "1:18",
        stock: "10",
        material: "Diecast Metal",
        featured: false,
        bestSeller: false,
      });
      setFile(null);
    } catch (error: any) {
      console.error(error);
      setMessage(`Error: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-24 max-w-3xl min-h-screen">
      <h1 className="text-4xl font-display font-bold mb-8">Admin: Add Product</h1>
      
      {message && (
        <div className={`p-4 mb-8 rounded-sm ${message.includes("Error") ? "bg-red-500/20 text-red-500 border border-red-500/50" : "bg-green-500/20 text-green-500 border border-green-500/50"}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-charcoal p-8 border border-foreground/5 rounded-sm shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-silver mb-2">Product Name</label>
              <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-background border border-foreground/10 rounded-sm p-3 focus:border-accent-red outline-none transition-colors shadow-sm" />
            </div>
            <div>
              <label className="block text-sm text-silver mb-2">Price ($)</label>
              <input required type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} className="w-full bg-background border border-foreground/10 rounded-sm p-3 focus:border-accent-red outline-none transition-colors shadow-sm" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-silver mb-2">Description</label>
            <textarea required name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full bg-background border border-foreground/10 rounded-sm p-3 focus:border-accent-red outline-none transition-colors shadow-sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm text-silver mb-2">Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className="w-full bg-background border border-foreground/10 rounded-sm p-3 focus:border-accent-red outline-none transition-colors shadow-sm">
                <option>Sports Cars</option>
                <option>Muscle Cars</option>
                <option>Hypercars</option>
                <option>Vintage Racing</option>
                <option>Luxury</option>
                <option>JDM</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-silver mb-2">Scale</label>
              <input required type="text" name="scale" value={formData.scale} onChange={handleChange} className="w-full bg-background border border-foreground/10 rounded-sm p-3 focus:border-accent-red outline-none transition-colors shadow-sm" />
            </div>
            <div>
              <label className="block text-sm text-silver mb-2">Stock</label>
              <input required type="number" name="stock" value={formData.stock} onChange={handleChange} className="w-full bg-background border border-foreground/10 rounded-sm p-3 focus:border-accent-red outline-none transition-colors shadow-sm" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-silver mb-2">Material</label>
            <input required type="text" name="material" value={formData.material} onChange={handleChange} className="w-full bg-background border border-foreground/10 rounded-sm p-3 focus:border-accent-red outline-none transition-colors shadow-sm" />
        </div>

        <div>
          <label className="block text-sm text-silver mb-2">Product Image</label>
          <input required type="file" accept="image/*" onChange={handleFileChange} className="w-full text-sm text-silver file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:text-sm file:font-semibold file:bg-accent-red file:text-white hover:file:bg-red-600" />
        </div>

        <div className="flex gap-6 pt-4">
          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} className="w-4 h-4 accent-accent-red" />
            Featured Product
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input type="checkbox" name="bestSeller" checked={formData.bestSeller} onChange={handleChange} className="w-4 h-4 accent-accent-red" />
            Best Seller
          </label>
        </div>

        <button disabled={uploading} type="submit" className="w-full mt-6 bg-accent-red text-white py-4 rounded-sm font-bold uppercase tracking-widest hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
          {uploading ? "Uploading..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}
