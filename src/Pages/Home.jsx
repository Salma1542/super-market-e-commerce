import slider from '../assets/images/slider1.jpg'
import slider2 from '../assets/images/slider2.jpg'
import slider3 from '../assets/images/blog-3_01262cce-ca6e-4f5a-a9a8-93b9016af364.jpg'
import slider4 from '../assets/images/slider4.jpg'
import slider5 from '../assets/images/slider5.jpg'
import cat1 from '../assets/images/cat1.jpg'
import cat2 from '../assets/images/cat2.jpg'
import cat3 from '../assets/images/cat3.jpg'
import cat4 from '../assets/images/cat4.jpg'
import p1 from '../assets/images/p1.jpg'
import p11 from '../assets/images/p1-1.jpg'
import p2 from '../assets/images/p2.jpg'
import p22 from '../assets/images/p2-2.jpg'
import p3 from '../assets/images/p3.jpg'
import p33 from '../assets/images/p3-3.jpg'
import p4 from '../assets/images/p4.jpg'
import p44 from '../assets/images/p4-4.jpg'
import dealBanner from "../assets/images/imgi_88_dealbanner.jpg";
import { useEffect, useState } from 'react'
import ProductCard from '../Components/ProductCard'
import { useNavigate } from 'react-router-dom'
import './home.css'
import { use } from 'react'
const sectionStyle = {
  backgroundImage: `url(${dealBanner})`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center center',
  backgroundSize: 'cover'
};
export default function Home() {
    const navigate = useNavigate()
    const[products, setProducts] = useState([]) 
    useEffect(() => {
        fetch('/Data/Products.json').then(res=>res.json()).then(data=>setProducts(data.slice(0,8)))
    }, [])
    return (
        <>
        <div id="carouselExampleCaptions" className="carousel slide shadow-sm" data-bs-ride="carousel">
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>

            <div className="carousel-inner ">
                <div className="carousel-item active "data-bs-interval="3000">
                    <img src={slider} className="d-block w-100" alt="Fresh Fruits" style={{height: '500px', objectFit: 'cover'}} />
                    <div className="carousel-caption d-none d-md-block custom-caption text-start">
                        <h5 className="display-4 fw-bold text-success">Fresh fruits <br/> & vegetable</h5>
                        <p className="fs-5 text-dark bg-light d-inline-block p-2 rounded shadow-sm">Fresh fruit, vegetable on our product</p>
                        <div className="mt-3">
                            <button className="btn btn-success btn-lg rounded-pill">Shop Now</button>
                        </div>
                    </div>
                </div>

                <div className="carousel-item" data-bs-interval="3000">
                    <img src={slider2} className="d-block w-100" alt="Fresh Fruits" style={{height: '500px', objectFit: 'cover'}} />
                    <div className="carousel-caption d-none d-md-block custom-caption text-end">
                        <h5 className="display-4 fw-bold text-success">Fresh fruits <br/> & vegetable</h5>
                        <p className="fs-5 text-dark bg-light d-inline-block p-2 rounded shadow-sm">Fresh fruit, vegetable on our product</p>
                        <div className="mt-3">
                            <button className="btn btn-success btn-lg rounded-pill">Shop Now</button>
                        </div>
                    </div>
                </div>

                <div className="carousel-item" data-bs-interval="3000">
                    <img src={slider3} className="d-block w-100" alt="Fresh Fruits" style={{height: '500px', objectFit: 'cover'}} />
                    <div className="carousel-caption d-none d-md-block custom-caption text-start">
                        <h5 className="display-4 fw-bold text-success">Fresh fruits <br/> & vegetable</h5>
                        <p className="fs-5 text-dark bg-light d-inline-block p-2 rounded shadow-sm">Fresh fruit, vegetable on our product</p>
                        <div className="mt-3">
                            <button className="btn btn-success btn-lg rounded-pill">Shop Now</button>
                        </div>
                    </div>
                </div>
            </div>

            {}
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                <span className="carousel-control-prev-icon bg-dark rounded-circle" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                <span className="carousel-control-next-icon bg-dark rounded-circle" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
        <div className="container" style={{ marginTop: '100px' }}>
    <div className="row g-4"> 
        
        
        <div className="col-md-6 col-sm-12">
            <div className="main-slider position-relative overflow-hidden rounded">
                <img src={slider4} alt="Slider 4" className="img-fluid w-100" />
                <div className="img-info position-absolute top-50 start-0 translate-middle-y ps-4">
                    <p className='info fw-bold mb-3'>
                        Fresh fruits, vegetable <br/> on our product
                    </p>
                    <button className="btn btn-success btn-lg rounded-pill" onClick={() => navigate('/shop')}>Shop Now</button>
                </div>
            </div>
        </div>

        
        <div className="col-md-6 col-sm-12">
            <div className="main-slider position-relative overflow-hidden rounded">
                <img src={slider5} alt="Slider 5" className="img-fluid w-100" />
                <div className="img-info position-absolute top-50 start-0 translate-middle-y ps-4">
                    <p className='info fw-bold mb-3'>
                        Vegetable eggplant <br/> 100% fresh food
                    </p>
                    <button className="btn btn-success btn-lg rounded-pill" onClick={() => navigate('/shop')}>Shop Now</button>
                </div>
            </div>
        </div>

    </div>
</div>
        <div className="shopByCat " style={{marginTop:'100px'}}>
            <h3 className='text-center mb-5 mt-4'>Shop By Category</h3>
            <div className="row justify-content-center ">
                
                <div className=" col-lg-3 col-md-6 d-flex flex-column align-items-center">
                  <div className="cat-circle">
                <img src={cat1} alt="category" />
            <span className='catName'>Meets</span>
            </div>
            <p className="mt-3 fw-medium">12 Items</p>
                    </div>
                <div className=" col-lg-3 col-md-6 d-flex flex-column align-items-center">
                  <div className="cat-circle">
                <img src={cat2} alt="category" />
                        <span className='catName '>Fruits</span>
            </div>
            <p className="mt-3 fw-medium">12Items</p>

                    </div>
                <div className=" col-lg-3 col-md-6 d-flex flex-column align-items-center">
                  <div className="cat-circle">
                <img src={cat3} alt="category" />
            <span className='catName'>Vegetables</span>
            </div>
            <p className="mt-3 fw-medium">12 Items</p>

                    </div>
                <div className=" col-lg-3 col-md-6 d-flex flex-column align-items-center">
                  <div className="cat-circle">
                <img src={cat4} alt="category" />
            <span className='catName '>Beverages</span>
            </div>
            <p className="mt-3 fw-medium">12 Items</p>
                    </div>
            </div>

        </div>
        <div className="trending-products container p-3" style={{marginTop:'150px'}}>
            <h2>Trending products</h2>
            <div className="row">
                <div className="col-lg-3 col-md-6 ">
                    <div className="product-card">
  <div className="image-container">
    <span className="badge">New</span>
    <img src={p1} className="primary-img" alt="apple" />
    <img src={p11} className="secondary-img" alt="apple hover" />
  </div>
  <div className="product-info">
    <h3 className='feature-title'>Fresh Latchi 100% organic</h3>
    <div className="stars">⭐⭐⭐⭐</div>
    <p className="price">$130.00 USD</p>
  </div>
</div>

                </div>
                <div className="col-lg-3 col-md-6">
                    <div className="product-card">
  <div className="image-container">
    <span className="badge">New</span>
    <img src={p2} className="primary-img" alt="apple" />
    <img src={p22} className="secondary-img" alt="apple hover" />
  </div>
  <div className="product-info">
    <h3 className='feature-title'>Fresh and healthy food</h3>
    <div className="stars">⭐⭐⭐⭐</div>
    <p className="price">$130.00 USD</p>
  </div>
</div>

                </div>
                <div className="col-lg-3 col-md-6">
                    <div className="product-card">
  <div className="image-container">
    <span className="badge">New</span>
    <img src={p3} className="primary-img" alt="apple" />
    <img src={p33} className="secondary-img" alt="apple hover" />
  </div>
  <div className="product-info">
    <h3 className='feature-title'>Fresh Latchi 100% organic</h3>
    <div className="stars">⭐⭐⭐⭐</div>
    <p className="price">$130.00 USD</p>
  </div>
</div>

                </div>
                <div className="col-lg-3 col-md-6">
                    <div className="product-card">
  <div className="image-container">
    <span className="badge">New</span>
    <img src={p4} className="primary-img" alt="apple" />
    <img src={p44} className="secondary-img" alt="apple hover" />
  </div>
  <div className="product-info">
    <h3 className='feature-title'>Fresh Latchi 100% organic</h3>
    <div className="stars">⭐⭐⭐⭐</div>
    <p className="price">$130.00 USD</p>
  </div>
</div>

                </div>
            </div>
        </div>
       <section className="deal-section col-md-12" style={sectionStyle}>
  <div className="content">
    <h3>Deal of the day!</h3>
    <p>We offer a hot deal offer every festival</p>
    
    <div className="timer ">
      <div className="time-box"><span>100</span> DAYS</div>
      <div className="separator">:</div>
      <div className="time-box"><span>18</span> HOURS</div>
      <div className="separator">:</div>
      <div className="time-box"><span>54</span> MINUTES</div>
      <div className="separator">:</div>
      <div className="time-box"><span>13</span> SECONDS</div>
    </div>

    <button className="shop-btn">Shop collection</button>
  </div>
</section>
  <div className="products container p-3 text-center" style={{marginTop:'150px'}}>
            <h2>Our products</h2>

<div className="row">
    {products.map((p) => (
        <div className="col-lg-3 col-md-6 mb-4" key={p.id}>

            <ProductCard items={p} />
        </div>
    ))}
    <button className="btn btn-primary showMore" style={{width:'180px',padding:'10px'}}onClick={() => navigate('/shop')}>View All Products</button>
</div>
  </div>
        </>
    )
}