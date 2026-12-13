import './Heading.css'
import heroWatch from '../../assets/images/product/product1.jpg'
import heading1 from '../../assets/images/heading-1.png'
import heading2 from '../../assets/images/heading-2.png'
import heading3 from '../../assets/images/heading-3.png'
import heading4 from '../../assets/images/heading-4.png'
import { Link } from 'react-router-dom'

const features = [
  {
    img: heading1,
    title: 'Free Shipping',
    text: 'Free delivery worldwide',
  },
  {
    img: heading4,
    title: 'Secure Payment',
    text: 'Protected checkout',
  },
  {
    img: heading3,
    title: 'Easy Returns',
    text: '30 days money back',
  },
  {
    img: heading2,
    title: '24/7 Support',
    text: 'Real people, any time',
  },
]

function Heading() {
  return (
    <div className='Heading container'>
      <div className='hero'>
        <div className='hero-text'>
          <span className='hero-eyebrow'>Popular Watch</span>
          <h1>Best Men&apos;s Watches</h1>
          <p>
            Hand-picked watches for men who care how time looks. Free shipping,
            easy returns and support that actually answers.
          </p>
          <Link className='hero-btn' to='/shop'>Shop Now</Link>
        </div>
        <div className='hero-img'>
          <img src={heroWatch} alt="Men's watch from Dark Look" />
        </div>
      </div>
      <div className="row mt-5 mm ">
        {features.map((feature, index) => (
          <div className="col-lg-3 col-md-6 col-sm-12" key={index}>
            <div className='flex'>
              <div>
                <img src={feature.img} alt="" />
              </div>
              <div className='d-flex flex-column'>
                <b>{feature.title}</b>
                <span>{feature.text}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Heading
