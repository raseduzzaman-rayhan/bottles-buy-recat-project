import React from 'react';

const Bottle = ({ bottle, handleAddToCart }) => {
    const { category, name, seller, price, stock, ratingsCount, img } = bottle;
    return (
        <div>
            <div className="max-w-sm mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition duration-300">
                {/* Image */}
                <figure className='p-1'>
                    <img
                        src={img}
                        className="w-full"
                    />
                </figure>

                {/* Content */}
                <div className="p-4 space-y-2">

                    {/* Name & Category */}
                    <h2 className="text-lg font-semibold text-gray-800">
                        {name}
                        <div className="flex items-center text-yellow-500">
                            {"★".repeat(4)}{"☆".repeat(1)}
                            <span className="ml-2 text-gray-600 text-sm">({ratingsCount})</span>
                        </div>
                    </h2>
                    <p className="text-sm text-gray-500">Category: {category}</p>

                    {/* Seller */}
                    <p className="text-sm text-gray-600">Seller: <span className="font-medium">{seller}</span></p>

                    {/* Price */}
                    <p className="text-lg font-bold text-blue-600">Price: ${price}</p>
                    <p className='text-yellow-700'>Stock: <span className="font-medium text-red-500">{stock}</span></p>

                    {/* Button */}
                    <button
                        onClick={() => handleAddToCart(bottle)}
                        className="w-full bg-blue-600 text-white py-2 rounded-lg mt-2 hover:bg-blue-700 transition">
                        Add to Cart
                    </button>
                </div>
            </div>

        </div>
    );
};

export default Bottle;