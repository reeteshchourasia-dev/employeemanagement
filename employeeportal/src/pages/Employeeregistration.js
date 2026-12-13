import { useState } from 'react';
export default function(){
  const [values, setValues] = useState({ ItemName: '', ItemDec: '' });
  const [errors, setErrors] = useState({});
    const validate = () => {
    const newErrors = {};
    if (values.ItemName.length <=0) {
      newErrors.ItemName = 'employee name cannot empty!';
    }
    if (values.ItemDec.length <=0) {
      newErrors.ItemDec = 'email address must be enter!';
    }
    return newErrors;
  };
const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };
   const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      console.log('Form submitted:', values);
      
    }
  };
    return(
        <div className="col-md-6 bg-warning-subtle text-dark p-3" style={{ marginLeft: '250px' }}>
   <div class="form-field"><br></br>
    <label for="exampleInputEmail1"> <h4> Registration Form</h4></label><br></br>
<form onSubmit={handleSubmit} noValidate>
  <div class="form-group">
    <label for="exampleInputEmail1">Employee Name</label>
    <input type="text" name='ItemName' value={values.ItemName} class="form-control" onChange={handleChange}></input>
  {errors.ItemName && <p style={{ color: 'red' }}>{errors.ItemName}</p>}
   </div>
  <div class="form-group">
    <label for="exampleInputPassword1">Email Address</label>
    <input type="text" name='ItemDec' value={values.ItemDec} class="form-control" onChange={handleChange}></input>
    {errors.ItemDec && <p style={{ color: 'red' }}>{errors.ItemDec}</p>}
  </div>
  <button type="submit" class="btn btn-primary">Submit</button>
</form>
   </div>
</div>
    );
}