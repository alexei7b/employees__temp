import './app-filter.css';

const AppFilter = ({ filter, onFilterChange }) => {

    const buttonsData = [
        { name: 'all', label: 'All employees' },
        { name: 'rise', label: 'Rise salary' },
        { name: 'moreThen1000', label: 'Salary more then $1000' }
    ]

    const buttons = buttonsData.map(({ name, label }) => {
        const active = filter === name;
        const clazz = active ? 'btn-light' : 'btn-outline-light'
        return (
            <button
                className={`btn ${clazz}`}
                type="button"
                key={name}
                onClick={() => onFilterChange(name)}>
                {label}
            </button>
        )
    })
    return (
        <div className="btn-group">
            {buttons}
        </div>
    );
}


export default AppFilter;