import { useQuery, gql } from '@apollo/client';
import { useParams } from 'react-router-dom'; 
import { Link } from "react-router-dom"; 
import './Single.css'    

const TYPE_DETAILS = gql`
  query GetModelDetails($brandId: ID!, $modelId: ID!) {
    findUniqueModel(
      brandId: $brandId
      modelId: $modelId
    ) {
      id
      name
      image
      price
      description
      specs {
        bodyWood
        neckWood
        fingerboardWood
        pickups
        tuners
        scaleLength
        bridge
      }
    }
  }
`;

function Single() {
  const { modelId, brandId } = useParams();

  const { error, loading, data } = useQuery(TYPE_DETAILS, {
    variables: { brandId, modelId },
  });

  console.log(error, loading, data);

  if (loading) return <div>buffering....</div>;
  if (error) return <div>Something went wrong</div>;

  const model = data.findUniqueModel;

  return (
    <div className="modelDetails">
      <h1>{model.name}</h1>
      <img src={model.image} alt={model.name} />
      <p>Price: ${model.price}</p>
      <p>{model.description}</p>

      <h2>Specifications</h2>
      <ul>
        <li>Body Wood: {model.specs.bodyWood}</li>
        <li>Neck Wood: {model.specs.neckWood}</li>
        <li>Fingerboard: {model.specs.fingerboardWood}</li>
        <li>Pickups: {model.specs.pickups}</li>
        <li>Tuners: {model.specs.tuners}</li>
        <li>Scale Length: {model.specs.scaleLength}</li>
        <li>Bridge: {model.specs.bridge}</li>
      </ul>

      {/* Example of a Back Link */}
      <Link to={`/brands/${brandId}`}>Back to Brand</Link>
    </div>
  );
}

export default Single;