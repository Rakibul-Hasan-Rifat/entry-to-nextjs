import ProductCard, { IProduct } from "@/ui/product-card";

export default async function ProductPage() {

    const response = await fetch("http://localhost:5000/products");
    const products = await response.json();
    console.log(products);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {
                products.map((product: IProduct) => (
                    <ProductCard key={product.id} product={product} />
                ))
            }
        </div>
    )
}