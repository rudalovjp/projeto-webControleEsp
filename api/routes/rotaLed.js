import { publicar, onMessage, TOPICO_STATUS, TOPICO_COMANDO_LED } from '../services/mqttClient.js';

let ultimoStatus = "Desconhecido";
let ultimoEstadoLed = "Desconhecido";

//Registrar a função de escuta para o tópico de status
onMessage(TOPICO_STATUS, (mensagem) => {
    ultimoStatus = mensagem;
    console.log(`Mensagem recebida no tópico ${TOPICO_STATUS}: ${ultimoStatus}`);
})
onMessage(TOPICO_COMANDO_LED, (mensagem) => {
    ultimoEstadoLed = mensagem;
    console.log(`Mensagem recebida no tópico ${TOPICO_COMANDO_LED}: ${ultimoEstadoLed}`);
})

class rotaLed {
    static lerStatus(req, res) {
        try {
            console.log(`Status: ${ultimoStatus}`);
            res.status(200).json({
                status: ultimoStatus,
                estadoLed: ultimoEstadoLed});
        } catch (error) {
            console.error('Erro ao obter status:', error);
            res.status(500).json({ error: 'Erro ao obter status' });
        }
    }

    static enviaComando(req, res) {
        const { comando } = req.body;

        try{
            //publicar o tópico assinado
            publicar(TOPICO_STATUS, comando);
            const estadoLed = comando === 'LIGADO' ? '1' : '0';
            publicar(TOPICO_COMANDO_LED, estadoLed);
            res.status(200).json({ message: `Comando ${comando} enviado com sucesso!` });
        } catch(error) {
            res.status(500).json({ error: 'Erro ao enviar comando' });
        }
    }

}

export default rotaLed;