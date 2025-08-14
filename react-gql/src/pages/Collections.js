import { useQuery, gql } from '@apollo/client'
import { useParams } from 'react-router';
import { Link } from "react-router";
import "./Collections.css"

function Collections() {
    const { id } = useParams();

    const GET_ALL_MODELS = gql`
        query {
            findBrandModels(
                id: ${id}
                sortBy: {
                field: name
                order: ASC
                }
            ) 
            {
                id
                name
                image
                price
            }
}`;


const {error, loading, data} = useQuery(GET_ALL_MODELS);
    
    console.log(error, loading, data);

    if(loading) return <div> buffering.... </div>

    if(error) return <div>Something went wrong</div>

  return (
    <div className='allModels'>  
        {data.findBrandModels.map(Model=> 
            <Link to={Model.id} className='ModelCollection'>
            <img className='model_image' src={Model.image}/>
            <p>{Model.name}</p>
          <p>${Model.price}</p>
            </Link>        
        )}
    </div>
  )

}

export default Collections;