import Navber from '@/components/shared/Navber';
import React from 'react';
import { monserrat } from '../layout';

const AuthLayout = ({children}) => {
    return (
        <div className={`${monserrat.className}`}>
            <Navber></Navber>
            {children}
        </div>
    );
};

export default AuthLayout;