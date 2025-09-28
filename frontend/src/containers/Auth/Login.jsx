import React, { Component } from "react";
import { connect } from "react-redux";
import { push } from "connected-react-router";

import * as actions from "../../store/actions";
import "./Login.scss";
import { handleLoginApi } from "../../services/userService";
// import { FormattedMessage } from 'react-intl';

class Login extends Component {
    constructor(props) {
        super(props);
        this.state = {
            username: "",
            password: "",
            showPassword: false,
            rememberMe: false,
            errorMessage: "",
        };
    }

    handleChange = (e) => {
        this.setState({ [e.target.name]: e.target.value });
    };

    handleTogglePassword = () => {
        this.setState((prev) => ({ showPassword: !prev.showPassword }));
    };

    // handleCheckbox = () => {
    //     this.setState((prev) => ({ rememberMe: !prev.rememberMe }));
    // };

    handleLogin = async (e) => {
        e.preventDefault();

        this.setState({
            errorMessage: "",
        });

        try {
            let data = await handleLoginApi(this.state.username, this.state.password);
            if (data && data.errCode !== 0) {
                this.setState({
                    errorMessage: data.message,
                });
            }
            if (data && data.errCode === 0) {
                this.props.userLoginSuccess(data.user);
                console.log("login success");
            }
        } catch (error) {
            if (error.response) {
                if (error.response.data) {
                    this.setState({
                        errorMessage: error.response.data.message,
                    });
                }
            }
        }
    };

    render() {
        const { username, password, showPassword, rememberMe } = this.state;

        return (
            <div className="login-background d-flex align-items-center justify-content-center">
                <div className="login-container shadow rounded-3">
                    <form className="login-content g-3 p-4" onSubmit={this.handleLogin}>
                        <h2 className="text-center fw-bold">Login</h2>

                        {/* Username */}
                        <div className="col-12">
                            <label htmlFor="username" className="form-label">
                                Username
                            </label>
                            <div className="position-relative w-100">
                                <i className="far fa-user icon-input" aria-hidden="true"></i>
                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    className="form-control input-login"
                                    placeholder="Enter your username"
                                    value={username}
                                    onChange={this.handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="col-12 mt-2">
                            <label htmlFor="password" className="form-label">
                                Password
                            </label>
                            <div className="position-relative w-100">
                                <i className="fas fa-lock icon-input" aria-hidden="true"></i>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    className="form-control input-login pe-5"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={this.handleChange}
                                    required
                                />
                                <i
                                    className={`far ${
                                        showPassword ? "fa-eye" : "fa-eye-slash"
                                    } icon-password`}
                                    role="button"
                                    tabIndex={0}
                                    onClick={this.handleTogglePassword}
                                    aria-label="Toggle password visibility"
                                ></i>
                            </div>
                        </div>

                        {/* errorMessage */}
                        <div className="col-12 mt-1" style={{ color: "red" }}>
                            {this.state.errorMessage}
                        </div>

                        {/* Remember me + Forgot */}
                        <div className="col-12 d-flex justify-content-between align-items-center my-3">
                            <div className="form-check">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="rememberMe"
                                    checked={rememberMe}
                                    onChange={this.handleCheckbox}
                                />
                                <label htmlFor="rememberMe" className="form-check-label">
                                    Remember me
                                </label>
                            </div>
                            <a href="/forgot-password" className="forgot-password fw-semibold">
                                Forgot password?
                            </a>
                        </div>

                        {/* Login button */}
                        <div className="col-12">
                            <button type="submit" className="btn btn-primary w-100">
                                Login
                            </button>
                        </div>

                        {/* Sign up */}
                        <div className="col-12 text-center my-2">
                            <span>Don't have an account?</span>{" "}
                            <a href="/signup" className="sign-up">
                                Sign up
                            </a>
                        </div>

                        {/* Social login */}
                        <div className="col-12 text-center mb-2">or connect with</div>
                        <div className="col-12 d-flex justify-content-center gap-3">
                            <button
                                type="button"
                                className="btn btn-outline-primary rounded-circle"
                            >
                                <i className="fab fa-facebook-f fs-3"></i>
                            </button>
                            <button type="button" className="btn btn-outline-danger rounded-circle">
                                <i className="fab fa-google fs-3"></i>
                            </button>
                            <button type="button" className="btn btn-outline-dark rounded-circle">
                                <i className="fab fa-github fs-3"></i>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }
}

const mapStateToProps = (state) => {
    return {
        language: state.app.language,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        navigate: (path) => dispatch(push(path)),
        // adminLoginFail: () => dispatch(actions.adminLoginFail()),
        userLoginSuccess: (userInfo) => dispatch(actions.userLoginSuccess(userInfo)),
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(Login);
