-- Create a table for products
CREATE TABLE IF NOT EXISTS public.products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    price NUMERIC NOT NULL,
    category TEXT NOT NULL,
    image TEXT NOT NULL,
    description TEXT NOT NULL,
    rating NUMERIC DEFAULT 0,
    stock INTEGER DEFAULT 0,
    scale TEXT NOT NULL,
    material TEXT NOT NULL,
    featured BOOLEAN DEFAULT false,
    "bestSeller" BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Turn on Row Level Security
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Allow anonymous read access to products
CREATE POLICY "Allow public read access to products"
    ON public.products FOR SELECT
    USING (true);

-- Allow anonymous insert access to products (for your simple admin panel)
-- WARNING: In a production app, you should restrict this to authenticated admins only.
CREATE POLICY "Allow public insert access to products"
    ON public.products FOR INSERT
    WITH CHECK (true);

-- Allow anonymous update/delete access
CREATE POLICY "Allow public update access to products"
    ON public.products FOR UPDATE
    USING (true);
CREATE POLICY "Allow public delete access to products"
    ON public.products FOR DELETE
    USING (true);


-- Create a storage bucket for product images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- Allows public to read images
CREATE POLICY "Allow public view for product-images"
ON storage.objects FOR SELECT USING (
    bucket_id = 'product-images'
);

-- Allows public to upload images (again, restrict in production)
CREATE POLICY "Allow public upload for product-images"
ON storage.objects FOR INSERT WITH CHECK (
    bucket_id = 'product-images'
);
