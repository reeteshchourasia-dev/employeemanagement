import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboardcontenet from './Dashboardcontent';
import Employeeregistration from './Employeeregistration';
import AddEmployee from './AddEmployee';
import Success from '../components/Success';
export default function Dashboard(){
    const horizontallist ={
    display: 'flex',
    listStyletype: 'none', 
    padding: 0, 
    margin: 0,        
    gap: '20px', 
   
  };
    return(
     <div className='container '>
        <h2>Employee Management System</h2>
      <BrowserRouter>
      {/* Your app content */}
      <nav className='navbar navbar-dark bg-primary'  style={horizontallist}>
        <Link className='nav-item nav-link' to="/">Employee Dashboard</Link> |{" "}
        <Link className='nav-item nav-link' to="/EmployeeRegistration">Employee Registration</Link> |{" "}
      </nav>
       <br/>
     <Routes>
        <Route path="/" element={<Dashboardcontenet/>} />
        <Route path="/EmployeeRegistration" element={<AddEmployee/>} />
         <Route path="/success" element={<Success/>} />
      </Routes>
       <br/>
       </BrowserRouter>
     </div>
    );
}