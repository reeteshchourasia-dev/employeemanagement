import Counter from "./counter";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmployee } from "../features/employeeThunks";
import { useEffect, useState } from "react";
import DaTable from "../components/DataTable/DataTable";
import DataTable from 'react-data-table-component';
const COUNT = 60;
export default function Dashboardcontenet() {
  const dispatch = useDispatch();
  const { items, status, error, lastFetchedAt } = useSelector((s) => s.employee);
  const [text, setText] = useState('');
  const [countdown, setCountdown] = useState(COUNT);

  useEffect(() => {
    const load = () => {
      dispatch(fetchEmployee());
      setCountdown(COUNT);
    };
    load();
    const refreshTimer = setInterval(load, COUNT * 1000);
    const tickTimer = setInterval(()=> setCountdown((c)=>(c<=1? COUNT : c - 1)),1000);
    return()=>{
      clearInterval(refreshTimer);
      clearInterval(tickTimer);
    }
  }, [dispatch]);

  const handleTextChange = (e) => {
    setText(e.target.value)
  }
  if (status === 'pending') return <p>Loading...</p>;
  if (status === 'failed') return <p>Error: {error}</p>;

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-6">
          All employee details
        </div>

        <div className="col-md-6 text-end">
          <label htmlFor="user-input">Global Search : </label>
          <input
            id="user-input"
            type="text"
            value={text}
            onChange={(e) => handleTextChange(e)}
            placeholder="Type here..."
          />
        </div>
        <div className="col-md-6 alert alert-info py-1 px-2">
          Employee data status : {status}
        </div>
        <div className="col-md-6 alert alert-info py-1 px-2">
         Auto Refereshes in : <strong>{countdown}</strong> Seconds. {lastFetchedAt && <>last updated {new Date(lastFetchedAt).toLocaleTimeString()}</>}
        </div>
        <div className="col-md-12">
          <DaTable text={text} />
        </div>
      </div>
      <Counter></Counter>
    </div>
  );
}