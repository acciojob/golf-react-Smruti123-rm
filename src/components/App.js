import React, { Component } from "react";
import '../styles/App.css';

class App extends Component {
    constructor(props) {
        super(props);

        this.state = {
            renderBall: false,
            posi : 0
        };

        this.buttonClickHandler = this.buttonClickHandler.bind(this);
        this.handleKeyDown = this.handleKeyDown.bind(this);
    };

    buttonClickHandler() {
        this.setState({
            renderBell: true
        });
   
   }

    handleKeyDown(event) {
        if (event.keyCode === 39 || event.key === "ArrowRight") {
            if(this.state.renderBall){
                this.setState((prevState) => ({
                    posi: prevState.posi + 5
                }));
            }
        }
    }

    // bind ArrowRight keydown event
    componentDidMount() {
        document.addEventListener("keydown", this.handleKeyDown);
    }

    componentWillUnmount() {
        document.removeEventListener("keydown", this.handleKeyDown);
    }
    
renderChoice() {
        if (this.state.renderBall) {
            return (
                <div
                    className="ball"
                    style={{
                        left: `${this.state.posi}px`
                    }}
                ></div>
            );
        }

        return (
            <button
                className="start"
                onClick={this.buttonClickHandler}
            >
                Start
            </button>
        );
    }

    render() {
        return (
            <div className="playground">
                {this.renderChoice()}
            </div>
        );
    }
}


export default App;
