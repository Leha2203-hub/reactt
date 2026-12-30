import { Fragment } from 'react';
import { Link } from 'react-router';
import './header.css';
import '../../starting-code/styles/pages/orders.css';

const orders = [
  {
    date: 'August 12', total: '$35.06', id: '27cba69d-4c3d-4098-b42d-ac7fa62b7664',
    products: [
      { image: 'athletic-cotton-socks-6-pairs.jpg', name: 'Black and Gray Athletic Cotton Socks - 6 Pairs', arrival: 'August 15', quantity: 1 },
      { image: 'adults-plain-cotton-tshirt-2-pack-teal.jpg', name: 'Adults Plain Cotton T-Shirt - 2 Pack', arrival: 'August 19', quantity: 2 },
    ],
  },
  {
    date: 'June 10', total: '$41.90', id: 'b6b6c212-d30e-4d4a-805d-90b52ce6b37d',
    products: [{ image: 'intermediate-composite-basketball.jpg', name: 'Intermediate Size Basketball', arrival: 'June 17', quantity: 2 }],
  },
];

export function OrdersPage() {
  return <>
    <div className="header">
      <div className="left-section"><Link to="/" className="header-link"><img className="logo" src="/images/logo-white.png" alt="Home" /><img className="mobile-logo" src="/images/mobile-logo-white.png" alt="Home" /></Link></div>
      <div className="middle-section"><input className="search-bar" type="search" placeholder="Search" aria-label="Search" /><button className="search-button" aria-label="Search"><img className="search-icon" src="/images/icons/search-icon.png" alt="" /></button></div>
      <div className="right-section"><Link className="orders-link header-link" to="/orders"><span className="orders-text">Orders</span></Link><Link className="cart-link header-link" to="/checkout"><img className="cart-icon" src="/images/icons/cart-icon.png" alt="" /><div className="cart-quantity">3</div><div className="cart-text">Cart</div></Link></div>
    </div>
    <main className="orders-page">
      <div className="page-title">Your Orders</div>
      {orders.map((order) => <section className="order-container" key={order.id}>
        <div className="order-header"><div className="order-header-left-section"><div className="order-date"><div className="order-header-label">Order Placed:</div><div>{order.date}</div></div><div className="order-total"><div className="order-header-label">Total:</div><div>{order.total}</div></div></div><div className="order-header-right-section"><div className="order-header-label">Order ID:</div><div>{order.id}</div></div></div>
        <div className="order-details-grid">{order.products.map((product) => <Fragment key={product.name}>
          <div className="product-image-container"><img src={`/images/products/${product.image}`} alt={product.name} /></div>
          <div className="product-details"><div className="product-name">{product.name}</div><div className="product-delivery-date">Arriving on: {product.arrival}</div><div className="product-quantity">Quantity: {product.quantity}</div><button className="buy-again-button button-primary"><img className="buy-again-icon" src="/images/icons/buy-again.png" alt="" /><span className="buy-again-message">Add to Cart</span></button></div>
          <div className="product-actions"><Link to="/tracking"><button className="track-package-button button-secondary">Track package</button></Link></div>
        </Fragment>)}</div>
      </section>)}
    </main>
  </>;
}
