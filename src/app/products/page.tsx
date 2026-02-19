import ProductCard, { IProduct } from "@/ui/product-card";

export default async function ProductPage() {

    const response = await fetch("http://localhost:5000/products", {
        cache: "no-store"
    });
    const products = await response.json();
    const categories = Array.from(new Set(products.map((product: IProduct) => product.category)));

    console.log(products, Array.from(new Set(products.map((product: IProduct) => product.category))));

    return (
        <div className="w-full">
            <div className="flex justify-between items-center gap-2 flex-wrap my-4">
                <h2 className="col-span-full text-2xl font-bold">Products</h2>
                <div className="flex flex-wrap gap-1">
                    {
                        categories.map((category: string | unknown, index) => (
                            <span key={index} className="badge badge-outline cursor-pointer hover:bg-white hover:text-black">{typeof category === "string" ? category : "Uncategorized"}</span>
                        ))
                    }
                </div>
            </div>
            <div >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {
                        products.map((product: IProduct) => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}