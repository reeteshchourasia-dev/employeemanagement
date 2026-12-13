import { useState } from 'react';
import { addEmployee } from "../features/employeeThunks";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from 'react-router-dom';
export default function RegistrationForm() {
  const [values, setValues] = useState({ firstName: '', lastName: '', age: '', gender: '', email: '', department: '' });
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const validate = () => {
    const newErrors = {};
    if (values.firstName.trim().length <= 0) {
      newErrors.firstName = 'Please enter first name';
    }
    if (values.lastName.trim().length <= 0) {
      newErrors.lastName = 'Please enter last name';
    }
    if (values.age.trim().length <= 0) {
      newErrors.age = 'Please enter your age';
    }
    if (values.gender.trim().length <= 0) {
      newErrors.gender = 'Please select your gender';
    }
    if (values.email.trim().length <= 0) {
      newErrors.email = 'Please enter your email';
    }
    if (values.department.trim().length <= 0) {
      newErrors.department = 'Please select your department';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    if (e.target.name==="age" && !isNumeric(e.target.value) )
      return false;
     if (e.target.name==="email" && !validateEmail(e.target.value) )
     setErrors({...errors, email : "Email is not valid"});
    else
      setErrors({});

    setValues({ ...values, [e.target.name]: e.target.value });
  };
const  isNumeric = (val) => {
  if (typeof val === "number") return Number.isFinite(val);
  if (typeof val === "string" ) {
    return Number.isFinite(Number(val));
  }
  return false;
}
const validateEmail = (email)=> {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(String(email).trim());
}
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
     dispatch(addEmployee(values));

      console.log('Form submitted:', values);
      navigate("/success")
    }
  };

  return (
    <div className="col-md-6" style={{ marginLeft: '250px' }}>
      <div className="form-field">
        <br />
        <label htmlFor="employeeName">
          <h4>Registration Form</h4>
        </label>
        <br />
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input
              id="firstName"
              type="text"
              name="firstName"
              value={values.firstName}
              className="form-control"
              onChange={handleChange}
            />
            {errors.firstName && <p style={{ color: 'red' }}>{errors.firstName}</p>}
          </div><div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input
              id="lastName"
              type="text"
              name="lastName"
              value={values.lastName}
              className="form-control"
              onChange={handleChange}
            />
            {errors.lastName && <p style={{ color: 'red' }}>{errors.lastName}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              type="text"
              name="age"
              value={values.age}
              className="form-control"
              onChange={handleChange}
            />
            {errors.age && <p style={{ color: 'red' }}>{errors.age}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              name="gender"
              value={values.gender}
              className="form-control"
              onChange={handleChange}>
              <option value="">-- Select Gender --</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errors.gender && <p style={{ color: 'red' }}>{errors.gender}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="emailAddress">Email Address</label>
            <input
              id="emailAddress"
              type="email"
              name="email"
              value={values.email}
              className="form-control"
              onChange={handleChange}
            />
            {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              name="department"
              value={values.department}
              className="form-control"
              onChange={handleChange}>
              <option value="">-- Select department --</option>
              <option value="Engineering">Engineering</option>
              <option value="Support">Support</option>
              <option value="Product Management">Product Management</option>
              <option value="Marketing">Marketing</option>
              <option value="Services">Services</option>
              <option value="Accounting">Accounting</option>
              <option value="Legal">Legal</option>
              <option value="Human Resources">Human Resources</option>
              <option value="Research and Development">Research and Development</option>
            </select>
            {errors.department && <p style={{ color: 'red' }}>{errors.department}</p>}
          </div>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}