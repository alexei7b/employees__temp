import { Component } from 'react';
import './employees-add-form.css';


class EmployeesAddForm extends Component {
    constructor(props) {
        super(props);
        this.state = {
            name: '',
            salary: ''
        }
    }
    onValueChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value
        })
    }
    onSubmit = (e) => {
        e.preventDefault();
        if (this.state.name.length < 3 || !this.state.salary) return
        this.props.onAdd(this.state.name, this.state.salary);
        this.setState({
            name: '',
            salary: ""
        })
    }

    render() {
        return (
            <div className="app-add-form">
                <h3>Add a new employee</h3>
                <form
                    onSubmit={this.onSubmit}
                    className="add-form d-flex">
                    <input type="text"
                        className="form-control new-post-label"
                        placeholder="Name?"
                        name="name"
                        value={this.state.name}
                        onChange={this.onValueChange} />
                    <input type="number"
                        className="form-control new-post-label"
                        placeholder="Salary $?"
                        name="salary"
                        value={this.state.salary}
                        onChange={this.onValueChange} />

                    <button type="submit"
                        className="btn btn-outline-light">Add the employee</button>
                </form>
            </div>
        );
    }
}

export default EmployeesAddForm;