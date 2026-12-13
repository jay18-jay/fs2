import React from "react";

// Error Boundary
class ErrorBoundary extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            errorMsg: ""
        };
    }

    static getDerivedStateFromError(error) {
        return {
            hasError: true,
            errorMsg: error.toString()
        };
    }

    componentDidCatch(error, errorInfo) {
        console.log(error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return <h3 style={{color: "red"}}>
                {this.state.errorMsg}
            </h3>;
        }

        return this.props.children;
    }
}

// Division Component
class DivisionComponent extends React.Component {

    render() {
        let a = 10;
        let b = 0;

        if (b === 0) {
            throw new Error("Division by zero!");
        }

        return <h3>Result: {a / b}</h3>;
    }
}

// Array Component
class ArrayComponent extends React.Component {

    render() {
        let arr = [1, 2, 3];
        let index = 5;

        if (index >= arr.length) {
            throw new Error("Array index out of bound!");
        }

        return <h3>Element: {arr[index]}</h3>;
    }
}

// Main Component
function App() {
    return (
        <div>
            <h2>React Error Boundaries Demo</h2>

            <ErrorBoundary>
                <DivisionComponent />
            </ErrorBoundary>

            <ErrorBoundary>
                <ArrayComponent />
            </ErrorBoundary>
        </div>
    );
}

export default App;