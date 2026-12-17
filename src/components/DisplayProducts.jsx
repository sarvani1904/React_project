import React from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import cakes from './data/cakes.js'
import breads from './data/breads.js';
import cookies from './data/cookies.js';
import pastries from './data/pastries.js'
import './DisplayProducts.css'


function DisplayProducts({cart,setcart}) {

   const [searchparams]=useSearchParams();
   const val=searchparams.get('search');
   console.log(val);


   const {categoryName}=useParams();
   
   let data=[];

   if(categoryName=="cakes"){
    data=cakes;
   }
   else if(categoryName=="breads"){
    data=breads;
   }
   else if(categoryName=="cookies"){
    data=cookies;

   }
   else if(categoryName=="pastries"){
    data=pastries;
   }else{
    data=[...cakes,...breads,...cookies,...pastries];
    console.log(data);
   }

  if(val){
    data=data.filter((x)=>x.name.toLowerCase().includes(val.toLowerCase()));
  }

  function cartitems(i){
    //finfing the item to add by matching id 
    let obj=data.find((n)=>n.id===(Number)(i));
    let exist=cart.some((o)=>o.id==obj.id);

    if(exist){
      alert("product already added");
    }else{
      alert("product added succesfully");
      setcart([...cart,obj]);
    }

    
  }

  if(data.length==0){
    return (
        <h1 style={{textAlign:"center",marginTop:"250px"}}>product not found😔</h1>
    )
  }


  return (
    <>
    <div className='pcontainer'>
        {
            data.map((x)=>(
                <div className="card" key={x.id}>
                    <img  className="pimg"src={x.image} alt="" />
                    <div className="contentt" >
                    <p>{x.name}</p>
                    <p>{x.price}</p>
                    <p>{x.description}</p>
                    <p>⭐{x.rating}</p>
                    <button className='order-btn' onClick={()=>{cartitems(x.id)}}>Add to cart</button>
                    </div>
                </div>
                
            ))
        }
    </div>
    
    </>
  )
}

export default DisplayProducts
