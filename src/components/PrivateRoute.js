import React from "react";
import { Redirect, Route } from 'react-router-dom';
import { useSelector } from "react-redux";

export default function PrivateRoute({children, ...rest}) {
    const token = useSelector(state => state.user.token);

    if(!token || token === '') {
        return <Redirect to="/" />;
    }

    return <Route {...rest}>{children}</Route>;
}