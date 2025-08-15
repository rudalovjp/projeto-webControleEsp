import React, { useState, useEffect } from 'react';
import { enderecoServidor } from '../../utils';
import { useNavigate } from 'react-router-dom';

export default function TelaLED() {
    const navigate = useNavigate();
    const [statusLed, setStatusLed] = useState('Desconhecido');

    const buscarStatus = async() => {
        try{
            const resposta = await fetch(`${enderecoServidor}/api/status`);
            const dados = await resposta.json();
            setStatusLed(dados.status);
        } catch (error){
            console.error('Erro ao buscar status do LED:', error);
        }
    }

    const enviarComando = async(comando) => {
        try {
            const resposta = await fetch(`${enderecoServidor}/api/comando`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    },
                body: JSON.stringify({ comando }),
            })
            const dados = await resposta.json();
            console.log(dados.message);
            buscarStatus(); // Atualiza o status após enviar o comando
        } catch (error) {
            console.log('Erro ao enviar comando', error)
        }
    }

    useEffect(() => {
        buscarStatus();
        const intervalo = setInterval(buscarStatus, 5000); // Atualiza a cada 5 segundos
        return () => clearInterval(intervalo); // Limpa o intervalo ao desmontar o componente
    });

    return (
        <div>
            <h1 className='font-bold text-2xl'>Controle do LED</h1>
            <h2 className='font-bold p-4'>Status Atual: {statusLed}</h2>
            <div className='mt-4 flex gap-2 h-12 items-center text-white'>
                <button className='p-3 bg-sky-500 rounded' onClick={() => enviarComando('LIGADO')}>Ligar</button>
                <button className='p-3 bg-red-500 rounded' onClick={() => enviarComando('DESLIGADO')}>Desligar</button>
            </div>
        </div>
        
    )
}