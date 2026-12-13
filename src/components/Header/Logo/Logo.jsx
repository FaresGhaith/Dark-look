import './Logo.css'
import { IoIosSearch } from "react-icons/io";
import logo from '../../../assets/images/logo.png'
import { FaCartPlus } from "react-icons/fa";
import { MdCancel } from "react-icons/md";
import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Logo({cart , otherChangeamount , delpro}) {
 const DropCart1 = useRef(null)
 const [term , setTerm] = useState('')
 const navegate = useNavigate()

 function toggledropcart(){
  DropCart1.current.classList.toggle('open')
}
function Search(e){
  e.preventDefault()
  const value = term.trim()
  navegate(value ? `/shop?q=${encodeURIComponent(value)}` : '/shop')
}
let total = 0
  return (
    <div className='Logo container'>
      <div className='flex tr justify-content-between py-4 '>
        <form className=' yh position-relative' onSubmit={Search}>
        <input
          type="text"
          value={term}
          onChange={e=>setTerm(e.target.value)}
          placeholder='Search products'
          aria-label='Search products'
          className='form-control py-1  border border-secondery rounded-0'
        />
        <button type='submit' aria-label='Search' className='icon position-absolute top-0 end-0 'style={{transform:'translate(-50% , 50%)'}}>
          <IoIosSearch />
        </button>
        </form>
        <div>
          <div>
            <img src={logo} alt="Dark Look" />
          </div>
         
        </div>
        <div className='Shoppin position-relative'>
          <div className='flex gap-3' onClick={toggledropcart}>
          <FaCartPlus className='cart' />
          <div className='d-flex flex-column gap-0 'style={{lineHeight:'1.2'}}>
            <p  className='m-0  p-0'>Shopping Cart</p>
            <span className='m-0 p-0 '>items({cart.length})</span>
          </div>
          </div>
          <div className='Dropdowncart position-absolute end-0 px-3' ref={DropCart1}>
            <div className="row">
              <div className="col-12">
                {cart.length? cart.map((el , index) => {
                  total += el.price * el.amount
                  return(

                <div key={index} className="row border-bottom border-secondary py-2 ">
                  <div className="col-10">
                    <div className="row g-2">
                      <div className="col-4">
                        <div>
                          <img src={el.img || el.thumbnail} alt="" className='card-img'/>
                        </div>
                      </div>
                      <div className="col-8">
                        <div className='d-flex flex-column gap-1'>
                          <b>{el.title}</b>
                          <p className='m-0'>${el.price * el.amount}</p>
                          <div className='d-flex gap-2'>
                            <button onClick={()=>otherChangeamount('plus' , el)} className='btn btn-dark rounded-1 btn-sm'>+</button>
                            <span>{el.amount}</span>
                            <button onClick={()=>otherChangeamount('minus' , el)} className='btn btn-dark rounded-1 btn-sm'>-</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1">
                  <MdCancel onClick={()=>delpro(el)} className='close ' />
                  </div>
                </div>
                  )
                
                
})
                : 
                <div className='text-danger  text-center'>Your cart is empty</div>
              }
              
              </div>
              <div className="col-12">
                <div className="flex justify-content-around">
                  <div className='text-dark fontw-bold '>Total</div>
                  <div className='text-dark fontw-bold '>${total.toFixed(2)}</div>
                </div>
              </div>
              <div className="col-12">
                <Link className='btn btn-dark w-100 rounded-0' style={{color : 'white'}} to={'/cart'}>Show Cart</Link>
              </div>
            </div>

          </div>
          </div>
      </div>
    </div>
  )
}

export default Logo
