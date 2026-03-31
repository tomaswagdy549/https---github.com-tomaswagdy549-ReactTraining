import React, { Component } from "react";

export default class Home extends Component {
  recipe = 
    {
      publisher: "All Recipes",
      image_url: "http://forkify-api.herokuapp.com/images/100111309d9.jpg",
      title: "Double Crust Stuffed Pizza",
      id: "664c8f193e7aa067e94e8297",
    }
    changeTitle = () => {
      this.recipe.title = "changed";
      this.setState({})
    }
  render() {
    return (
       <div class="card" style={{width: '10rem'}}>
        <img class="card-img-top" src={this.recipe.image_url} alt="Card image cap" />
        <div class="card-body">
          <h5 class="card-title">{this.recipe.publisher}</h5>
          <p class="card-text">
            {this.recipe.title}
          </p>
          <a onClick={this.changeTitle} class="btn btn-primary">
            Go somewhere
          </a>
        </div>
      </div>
    )
  }
}
