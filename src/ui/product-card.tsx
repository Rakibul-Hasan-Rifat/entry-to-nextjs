import Image from "next/image";

export interface IProduct {
    id: number;
    name: string;
    price: number;
    brand: string;
    stock: number;
    rating: number;
    category: string;
    imageUrl: string;
}


export default function ProductCard({ product }: { product: IProduct }) {
    const { imageUrl, name, price, brand, category, stock, rating } = product;
    return (
        <div className="card bg-base-100 shadow-sm border">
            <figure className="relative border-b">
                <Image
                    src={imageUrl}
                    alt={name}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover object-center" />
                <span className="badge absolute bottom-2 left-2">{stock > 0 ? "In Stock" : "Out of Stock"}</span>
                <span className="badge absolute bottom-2 right-2">
                    <Image
                        src={"/star.png"}
                        width={16}
                        height={16}
                        alt="Star Icon"
                    />
                    {rating}
                </span>
            </figure>
            <div className="card-body">
                <h2 className="card-title">
                    {name}
                    <div className="badge badge-secondary">${price}</div>
                </h2>
                <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                <div className="card-actions justify-end">
                    <div className="badge badge-outline">{brand}</div>
                    <div className="badge badge-outline">{category}</div>
                </div>
            </div>
        </div>
    )
}