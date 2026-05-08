import "./app-info.css";

const AppInfo = ({ increased, employees }) => {
    return (
        <div className="app-info">
            <h1>Employee Management in the Company </h1>
            <h2>Total Number of Employees:  {employees}</h2>
            <h2>Will Receive a Bonus: {increased}</h2>
        </div>
    )
}

export default AppInfo;