import './Featured.css'
import { MdArrowBackIos } from "react-icons/md";
import { MdArrowForwardIos } from "react-icons/md";
import { Link, Outlet, useLocation } from 'react-router-dom';

import fash from '../../assets/images/sub5.jpg'

const tabs = [
  { to: '/', label: 'New Arrivals' },
  { to: '/best-seller', label: 'Best Seller' },
  { to: '/featured', label: 'Featured' },
]

function Featured() {

  const location = useLocation()

  return (
    <section className='Featured container'>
      <div className="section-title flex justify-content-between border-bottom pb-2 px-3 ">
        <div className='text-uppercase fw-bold fs-5'>Featured Products</div>
        <div className='flex gap-4'>
          <ul className='flex'>
            {tabs.map((tab) => (
              <li key={tab.to}>
                <Link to={tab.to} className={location.pathname === tab.to ? 'active' : ''}>{tab.label}</Link>
              </li>
            ))}
          </ul>
          <div className='flex'>
            <div className='Slide-left'>
            <MdArrowBackIos />
            </div>
            <div className='Slide-right'><MdArrowForwardIos /></div>
          </div>
        </div>

      </div>

      <Outlet/>
      <div className='Fash'>
        <div>
          <img src={fash} alt="" className='w-100 mt-5' />
        </div>
      </div>

    </section>

  )
}

export default Featured
