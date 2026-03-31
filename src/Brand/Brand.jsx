import React from 'react'

export default function Brand({brandData}) {
  return (
    <div className="card m-4" style={{width: '18rem'}}  >
      <img className="card-img-top" src={brandData.image} alt="Card image cap" />
      <div className="card-body">
        <h5 className="card-title">{brandData.name}</h5>
        <p className="card-text">
          {brandData.publisher}
        </p>
        <a href="#" className="btn btn-primary">
          Go somewhere
        </a>
      </div>
    </div>
  );
}
