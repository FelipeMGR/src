
import React, { createContext, useState } from 'react';

export const HistoricoContext = createContext();

export function HistoricoProvider({ children }) {
    const [historico, setHistorico] = useState([]);

    function adicionarCalculo(calculo) {
        const novoCalculo = {
            id: Date.now().toString(),
            ...calculo,
            data: new Date().toLocaleDateString('pt-BR')
        };

        setHistorico((listaAtual) => [
            novoCalculo,
            ...listaAtual
        ]);
    }

    return (
        <HistoricoContext.Provider
            value={{ historico, adicionarCalculo }}
        >
            {children}
        </HistoricoContext.Provider>
    );
}
