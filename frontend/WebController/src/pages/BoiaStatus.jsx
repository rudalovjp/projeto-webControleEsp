import { useState, useEffect } from 'react';
import { enderecoServidor } from '../../utils';

export default function BoiaStatus() {
    const [statusBoia, setStatusBoia] = useState("");

    const buscarStatus = async () => {
        try{
            const resposta = await fetch(`${enderecoServidor}/api/statusBoia`);
            const dados = await resposta.json();
            setStatusBoia(dados.statusBoia);
        }catch(error){
            console.log('Erro ao buscar dados', error);
        }
    }
    useEffect(() => {
            buscarStatus();
            const intervalo = setInterval(buscarStatus, 5000); // Atualiza a cada 5 segundos
            return () => clearInterval(intervalo); // Limpa o intervalo ao desmontar o componente
        });

        return (
            <div className='max-w-xs mx-auto p-4'>
                <h1 className='text-xl font-bold text-center mb-4'>Nível de Água</h1>
                <div className='relative h-48 mx-auto border-2 border-gray-400 rounded bg-gray-100'>
                    <div className={`absolute bottom-0 w-full ${
                        statusBoia === 'ALTO' ? 'h-full bg-blue-500' //cheio
                        : 'h-1/2 bg-blue-400' //metade
                    }`}></div>
                </div>
                <p className='text-center md-4 font-medium'>
                    Status: {statusBoia === 'ALTO' ? (
                        <span className='text-red-600'>ALTO</span>
                    ) : (<span className='text-blue-600'>BAIXO</span>)
                    }
                </p>
            </div>
        )
}