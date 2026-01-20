import React, { createContext, useContext, useState } from 'react';

const NGOContext = createContext();

export const useNGORegistry = () => useContext(NGOContext);

export const NGOProvider = ({ children }) => {
    const [ngos, setNgos] = useState([
        { name: 'Mangrove Guardians', email: 'mangrove@example.com' },
        { name: 'Coastal Care', email: 'coastal@example.com' },
        { name: 'Ocean Roots', email: 'oceanroots@example.com' }
    ]);

    const registerNGO = (ngo) => {
        setNgos((prev) => [...prev, ngo]);
    };

    return (
        <NGOContext.Provider value={{ ngos, registerNGO }}>
            {children}
        </NGOContext.Provider>
    );
};
