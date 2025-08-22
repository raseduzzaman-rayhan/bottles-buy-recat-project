import React from 'react';
import { MdDelete } from 'react-icons/md';

const Cart = ({ cart, handleRemoveFromCart }) => {

    return (
        <div>
            <div className="flex gap-3 p-3">
                {
                    cart.map(bottle => <div className='w-20' key={bottle.id}>
                        <img src={bottle.img} alt="" />
                        <button 
                        className='flex gap-1 p-1 cursor-pointer items-center' 
                        onClick={() => handleRemoveFromCart(bottle)}>
                            <MdDelete />
                            <span>Delete</span>
                        </button>
                    </div>)
                }
            </div>
        </div>
    );
};

export default Cart;