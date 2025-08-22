import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import { addToStoredCart, getStoreCart } from '../../utilities/localStorage';
import Cart from '../Cart/Cart';

const Bottles = ({ bottlesPromise }) => {
    const [cart, setCart] = useState([]);

    const bottles = use(bottlesPromise);

    // useEffect : 
    useEffect(() => {
        const storedCartIds = getStoreCart();

        const storedCart = [];

        for (const id of storedCartIds) {
            const cartBottle = bottles.find(bottle => bottle.id === id);
            if (cartBottle) {
                storedCart.push(cartBottle)
            }
        }

        setCart(storedCart)
    }, [bottles])

    const handleAddToCart = (bottle) => {
        const newCart = [...cart, bottle];
        setCart(newCart);

        // save the bottle id in the storage
        addToStoredCart(newCart, bottle.id)

    }

    const handleRemoveFromCart = id => {
        console.log('remove item from the cart', id);
        const remainingCart = cart.filter(bottle => bottle.id !==id)
        setCart(remainingCart)
    }

    return (
        <div className='p-10'>
            <h2 className='text-4xl font-semibold text-amber-500 text-center'>
                All Bottles : {bottles.length}
            </h2>
            <h4>Selected Bottles : {cart.length}</h4>
            <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
            <div className="grid grid-cols-3 gap-5 p-5">
                {
                    bottles.map(bottle => <Bottle
                        bottle={bottle}
                        handleAddToCart={handleAddToCart}
                        key={bottle.id}></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;