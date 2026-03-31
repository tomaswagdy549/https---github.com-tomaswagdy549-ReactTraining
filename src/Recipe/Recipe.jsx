import React from 'react'

export default function Recipe({productData}) {
  return (
    <div className="card m-4" style={{width: '18rem'}}  >
      <img className="card-img-top" src={productData.image_url} alt="Card image cap" />
      <div className="card-body">
        <h5 className="card-title">{productData.title}</h5>
        <p className="card-text">
          {productData.publisher}
        </p>
        <a href="#" className="btn btn-primary">
          Go somewhere
        </a>
      </div>
    </div>
  );
}
