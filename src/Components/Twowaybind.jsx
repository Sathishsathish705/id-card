import { useState } from "react"
import './Twowaybind.css'
import Sample from './Sample'

function Twowaybind(){

    const[name,setName]=useState({

        Company_Name:"",
        Company_slogen:"",
        Name:"",
        Position:"",
        Mobile:"",
        Email:"",
        Website:"",
        Address:""
    }
    );

    const handlechange=(e)=>{
        const{name,value}=e.target;
        setName((prev)=>({...prev,[name]:value}));
    }
    return(
      <>
      
      <div id="main">
      <div id="home">
      <h1>Company Details From</h1>
      <p> Company Name <input class="input" type="text" name="Company_Name" value={name.Company_Name} onChange={handlechange}/></p>
      <p>Company Slogan <input class="input"  type="text" name="Company_slogen" value={name.Company_slogen} onChange={handlechange}/></p>
      <p>Name <input class="input" type="text" name="Name" value={name.Name} onChange={handlechange}/></p>
      <p>Position <input class="input" type="text" name="Position" value={name.Position} onChange={handlechange}/></p>
      <p>Mobile <input class="input" type="Number" name="Mobile" value={name.Mobile} onChange={handlechange}/></p>
      <p>Email <input  class="input" type="Email" name="Email" value={name.Email} onChange={handlechange}/></p>
      <p>Website <input class="input"  type="text" name="Website" value={name.Website} onChange={handlechange}/></p>
      <p>Address <input class="input" type="text" name="Address" value={name.Address} onChange={handlechange}/></p>
      <button class="input" >Reset</button>
      </div>
    <div id="home1">
        <Sample data={name} />
    </div>
    </div>
        </>
      
    )
}
export default Twowaybind