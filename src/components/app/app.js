import AppInfo from '../app-info/app-info';
import { Component } from 'react';
import SearchPanel from '../search-panel/search-panel';
import AppFilter from '../app-filter/app-filter';
import EmployeesList from '../employees-list/employees-list';
import EmployeesAddForm from '../employees-add-form/employees-add-form';

import './app.css';



class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [
        { name: 'Alex C', salary: 800, increase: false, rise: true, id: 1 },
        { name: 'Leona M', salary: 1800, increase: false, rise: false, id: 2 },
        { name: 'Jhon S', salary: 2800, increase: true, rise: false, id: 3 },
        { name: 'Mark K', salary: 3200, increase: false, rise: false, id: 4 }
      ],
      searchTerm: '',
      filter: 'all'


    }
    this.maxId = 4
  }

  deleteItem = (id) => {
    this.setState(({ data }) => ({
      data: data.filter(item => item.id !== id)
    }))
  }

  addItem = (name, salary) => {
    const newItem = {
      name,
      salary,
      increase: false,
      rise: false,
      id: this.maxId++
    }

    this.setState(({ data }) => {
      const newArr = [...data, newItem]
      return {
        data: newArr
      }
    })
  }

  onToggleProp = (id, prop) => {
    this.setState(({ data }) => ({
      data: data.map(item => {
        if (item.id === id) {
          return { ...item, [prop]: !item[prop] }
        }
        return item
      })
    }))
  }

  searchEmployees = (employees, searchTerm) => {
    if (searchTerm.length === 0) {
      return employees
    }

    return employees.filter(emp => {
      return emp.name.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1
    })
  }

  handleUpdateSearch = (searchTerm) => {
    this.setState({ searchTerm });
  }

  filterEmployees = (employees, filter) => {
    switch (filter) {
      case 'rise':
        return employees.filter(item => item.rise);
      case 'moreThen1000':
        return employees.filter(item => item.salary > 1000);
      default:
        return employees
    }
  }

  onFilterUpdate = (filter) => {
    this.setState({ filter })
  }


  render() {
    const { data, searchTerm, filter } = this.state;
    const employees = data.length;
    const increased = data.filter(item => item.increase).length;

    const visibleDate = this.filterEmployees(this.searchEmployees(data, searchTerm), filter)

    return (
      <div className="app">
        <AppInfo
          employees={employees}
          increased={increased}
        />

        <div className="search-panel">
          <SearchPanel
            onSearchChange={this.handleUpdateSearch}
          />
          <AppFilter
            filter={filter}
            onFilterChange={this.onFilterUpdate}
          />
        </div>

        <EmployeesList
          data={visibleDate}
          onDelete={this.deleteItem}
          onToggleProp={this.onToggleProp}


        />
        <EmployeesAddForm
          onAdd={this.addItem} />
      </div>
    );
  }

}

export default App;
