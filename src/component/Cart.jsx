import React from 'react';
import { toast } from 'react-toastify';

const Cart = ({cards, setCards}) => {
    const totalPrice= cards.reduce((sum, items)=> sum + items.price, 0)
    const hendlePayment = () =>{
        setCards([])
        toast.error("Payment Successful!")
    };

    const hendleDelete = (items) => {
        const filteredArry = cards.filter(c => c.id !== items.id)
        setCards(filteredArry)
        toast.error("Deleted this item!")
    }

    return (
        <div className='mb-20 max-w-5xl mx-auto'>
            
             <h1 className='text-2xl font-black'>Your carts</h1>
             {
                cards.length === 0 ? <p className='text-center text-3xl p-5'>cart is emty</p> :
                <>
                   <div className='space-y-5'>
              {
                cards.map(items => <div className='flex justify-between items-center border rounded-lg p-3' key={items.id}>
                   <div className='flex items-center gap-3'>
                     <div>
                        <img className='h-20 w-20 object-contain' src={items.image} alt="" />
                    </div>
                    <div>
                        <h2>{items.title}</h2>
                    </div>
                   </div>
                    <div className='flex gap-10 items-center'>
                        <h3>${items.price}/month</h3>
                        <button onClick={()=>hendleDelete(items)} className='btn rounded-full btn-error'>X</button>
                    </div>
                    
                </div>)
             }

           </div>
           <div className='flex justify-between items-center bg-black text-white text-2xl p-5 mt-5 rounded-lg'>
            <div>Total</div>
            <div>$ {totalPrice}/month</div>
           </div>
            <button onClick={hendlePayment} className='btn w-full mt-5 bg-red-500 text-white p-8 text-3xl rounded-lg'>Proceed to checkout</button>
                
                </>
             }
        
        </div>
    );
};

export default Cart;