import React from 'react';
import {images} from '../../constants'
import SubHeading from '../../components/SubHeading/SubHeading'

import './Chef.css';

const Chef = () => {





  return <>
  
  <div className='app__bg app__wrapper section__padding'>


    <div className="app__wrapper_img app__wrapper_img-reverse">

      <img src={images.chef} alt="the restaurant chief"/>
    </div>

<div className="app__wrapper_info">

  <SubHeading title={'Chef Word'}/>
  <h1 className='headtext__cormorant'>What We Believe In</h1>


  <div className='app__chef-content'> 

    <div className="app__chef-content_quote">
        <img src={images.quote} alt="quote" />
        <p className='p__opensans'> Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laborum, veritatis.</p>
    </div>
    <p className="p__opensans">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus culpa dignissimos fugit adipisci. Provident assumenda, error consequuntur molestiae laboriosam, officiis repellendus dolores cum porro repudiandae exercitationem quia labore corporis sequi!</p>
  </div>

    <div className="app__chef-sign">
      <p>Aymane GALIBOU</p>
        <p className='p__opensans'>Chef & Founder </p>
        <img src={images.sign} alt="sign" />

    </div>





</div>

</div>
  
  
  </>
}

export default Chef;

