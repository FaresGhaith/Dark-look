import React from 'react'
import Stars from './Stars';
import { FaHeart } from "react-icons/fa";
import { FaCartFlatbedSuitcase } from "react-icons/fa6";
import { Link } from 'react-router-dom'

function pro({val , index , Addtocart , AddtoWish}) {
  return (
    <div className="product">

    <Link className='images' to={`/singleproduct/${index}`}>
      <img src={val.img || val.thumbnail} alt={val.title} className='card-img' />
      <img src={val.images[0]} alt="" className='card-img ' />
    </Link>
    <div className="card-body d-flex flex-column align-items-center justify-conrent-center">
      <Link className='product-title' to={`/singleproduct/${index}`}><b>{val.title}</b></Link>
      <Stars/>
      <p style={{display : 'none'}}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quam eveniet provident magni dolorem blanditiis? Eveniet temporibus exercitationem eius reiciendis neque at nam! Id adipisci natus pariatur doloremque perferendis, minima nihil?</p>
      <p className='m-0 fw-bold'>${val.price}</p>
    </div>
    <div className="proces">
      <div onClick={()=>AddtoWish(val)}>
      <FaHeart/>
      </div>
      <div onClick={()=>Addtocart(val)}>
        <FaCartFlatbedSuitcase/>
      </div>
    </div>
    </div>
  )
}

export default pro
