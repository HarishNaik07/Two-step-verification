import React,{useState} from 'react';

const Form =()=>{
    const[data,setData]=useState(1);
    const[submitted,setSubmitted]=useState(false);

    const[formData,setFormData]=useState({
        name:"",
        email:"",
        role:"",
        accepted:""
    });

    const handleChange=(e)=>{
        const {name,value,type,checked}=e.target;
        setFormData((prev)=>({
            ...prev,
            [name]:type === 'checkbox' ? checked : value,
        }))
    };

    const isStep1Valid=
      formData.name?.trim() !== "" && 
      /\S+@\S+\.\S+$/.test(formData.email);
      
      const isStep2Valid =
        formData.role !== "" && formData.accepted;

        const handleSubmit=(e)=>{
          e.preventDefault();
          setFormData(true);
        }
      
        if(submitted){
            return(
                <div>
                    <h2>Submission Data</h2>
                    <p>Full Name:{formData.name}</p>
                     <p>Email:{formData.email}</p>
                    <p>Role:{formData.role}</p>
                    <p>Terms Accepted:{formData.accepted ? "YES" : "NO"}</p>
                </div>
            )
        }
    return (
        <div>
            <h1>Multiple form submit Data</h1>
            <form onSubmit={handleSubmit}>
                {data === 1 && (
                <>
                <h2>Basic Verifcation</h2>
                <label>Full Name</label>
                <input
                type='text' 
                name='name'
                value={formData.name}
                onChange={handleChange}
                />
                <label>Email Address</label>
                <input
                type='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                />
                <div>
                <button type='button'
                disabled={!isStep1Valid}
                onClick={()=>setData(2)}
                >
                    Next
                </button>
                </div>
                </>
                )}

                {data ===2 && (
                    <>
                 <h3>Step:2  Additional Details</h3>
                 <label>Role</label>
                 <select
                 name="role"
                 value={formData.role}
                 onChange={handleChange}
                 >
                <option value="">Select the Role</option>
                <option value="Developer"> Developer</option>
                <option value="Manager">Manager</option>
                <option value="Designer">Designer</option>
                 </select>

                 <div style={{marginTop:9}}>
                  <input 
                  type="checkbox"
                  name='accepted'
                  checked={formData.checked}
                  onChange={handleChange}
                  />
                  <label>Accept Terms & Conditions</label>
                 </div>
                 <div>
                    <button type='button' onClick={()=>setData(1)}>
                        Back
                    </button>
                    <button type='submit' disabled={!isStep2Valid}>
                        submit
                    </button>
                 </div>
                    </> 
                )}
            </form>
        </div>
    )
};
export default Form;