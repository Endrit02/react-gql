import { useQuery, gql } from '@apollo/client'
import './BrandsList.css';
import { Link } from "react-router";

const GET_BRANDS = gql`
query{
  findAllBrands{
    image
    id
    name 
    origin
  }
}	`;

export default function GetBrandsList() {
  
    const {error, loading, data} = useQuery(GET_BRANDS);
    
    console.log(error, loading, data);

    if(loading) return <div> buffering.... </div>

    if(error) return <div>Something went wrong</div>

  return (
    <div className='GetBrandList'>
      {data.findAllBrands.map(brand =>
        <Link to={brand.id} className='brandContent'>
          <img className="brand-img" src={brand.image}/>
         </Link>
      )}
    </div>
  )
}
