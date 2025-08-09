import React from 'react';
import {images} from '../../constants';
import Subheading from '../../components/SubHeading/SubHeading'

import './Header.css';

export default function Headera(){




return <>


<div className='app__header app__wrapper section__padding'>

  <div className="app__wrapper_info">

    <Subheading title={'Chase the new flavoorr'}/>
    <h1 className='app__header-h1'> The key to find diming</h1>
    <p className='p__opensans' style={{margin:'2rem 0'}}>

    Sit tellus lobortis sed senectus vivamus molestie. Condimentum volutpat morbi facilisis quam scelerisque sapien. Et, penatibus aliquam amet tellus 

    </p>
    <button type='button' className='custom__button'>Explore Menu</button>
    

  </div>
  
  <div className="app__wrapper_img">

    <img src={images.welcome} alt="images__welcome"/>


  </div>

</div>

</>

}