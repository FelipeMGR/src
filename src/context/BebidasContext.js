
import React, { createContext, useState } from 'react';

export const BebidasContext = createContext();

export function BebidasProvider({ children }) {

    const [bebidas, setBebidas] = useState([]);

    return (
        <BebidasContext.Provider
            value={{ bebidas, setBebidas }}
        >
            {children}
        </BebidasContext.Provider>
    );
}
