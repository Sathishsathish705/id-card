
import './Twowaybind.css'
function Sample(props){
console.log(props);

    return(
        <>
       <div>
        <h1>{props.data.Company_Name}</h1>
        <p>{props.data.Company_slogen}</p>
        </div>
        <p>
        <p>Name:{props.data.Name}</p>
        <p>Position:{props.data.Position}</p>
        <p>Mobile:{props.data.Mobile}</p>
        <p>Email:{props.data.Email}</p>
        <p>Address:{props.data.Address}</p>
       </p>
        <h3>{props.data.Website}</h3>
        
        </>

    )
}

export default Sample