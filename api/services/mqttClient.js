import mqtt from 'mqtt';

//Configurções do broker
const MQTT_BROKER_HOST = "9d19cc700cc44018b16cc529b323fc9d.s1.eu.hivemq.cloud";
const MQTT_BROKER_PORT = 8883;
const MQTT_USERNAME = "ricardodias";
const MQTT_PASSWORD = "TesteSenai1";

//topicos mqtt
const TOPICO_STATUS = "aulaLed/10/status";
const TOPICO_COMANDO_LED = "aulaLed/10/estadoLed";
const STATUS_BOIA = "projeto/10/statusBoia";
const TEMPERATURA = "projeto/10/temperatura";
const UMIDADE = "projeto/10/umidade";
const SENSOR_SOLO = "projeto/10/sensorUmidade";
const CONDICAO_SOLO = "projeto/10/condicaoSolo";


let mqttClient;
let subscriptions = {};

//conexao
const mqttOptions = {
    port: MQTT_BROKER_PORT,
    username: MQTT_USERNAME,
    password: MQTT_PASSWORD,
    protocol: 'mqtts',
    reconnectPeriod: 1000,
};

function conectarMqtt() {
    console.log('Tentando conectar ao broker MQTT...');
    mqttClient = mqtt.connect(`mqtts://${MQTT_BROKER_HOST}`, mqttOptions);

    mqttClient.on('connect', () => {
        console.log('Conectado com sucesso!');
        mqttClient.subscribe(TOPICO_STATUS, (err) => {
            if(!err)
            {
                console.log(`Inscrito no tópico: ${TOPICO_STATUS}`);
            }
        })
        mqttClient.subscribe(TOPICO_COMANDO_LED, (err) => {
            if(!err)
            {
                console.log(`Inscrito no tópico: ${TOPICO_COMANDO_LED}`);
            }
        })
        mqttClient.subscribe(STATUS_BOIA, (err) => {
            if(!err)
            {
                console.log(`Inscrito no tópico: ${TOPICO_COMANDO_LED}`);
            }
        })
        mqttClient.subscribe(TEMPERATURA, (err) => {
            if(!err)
            {
                console.log(`Inscrito no tópico: ${TEMPERATURA}`);
            }
        })
        mqttClient.subscribe(UMIDADE, (err) => {
            if(!err)
            {
                console.log(`Inscrito no tópico: ${UMIDADE}`);
            }
        })
        mqttClient.subscribe(SENSOR_SOLO, (err) => {
            if(!err)
            {
                console.log(`Inscrito no tópico: ${SENSOR_SOLO}`);
            }
        })
        mqttClient.subscribe(CONDICAO_SOLO, (err) => {
            if(!err)
            {
                console.log(`Inscrito no tópico: ${CONDICAO_SOLO}`);
            }
        })
    })

    mqttClient.on('message', (topic, message) => {
        //verificar se existe um tópico na lista de assinaturas
        if(subscriptions[topic])
        {
            subscriptions[topic](message.toString());
        }
    })

    mqttClient.on('error', (error) => console.error('Erro na conexão MQTT:', error));
    mqttClient.on('close', () => console.log('Conexão MQTT fechada'));
}

//Registrar função de callback para um tópico específico
function onMessage(topic, callback) {
    subscriptions[topic] = callback;
}


function publicar(topic, message){
    if(mqttClient && mqttClient.connected){
        mqttClient.publish(topic, message, {retrain: true})
        console.log(`Publicado no tópico ${topic}: ${message}`)
    }
    else{
        console.error('Erro ao publicar, cliente MQTT não está conectado');
    }
}

conectarMqtt();
export{publicar, onMessage, TOPICO_STATUS, TOPICO_COMANDO_LED, STATUS_BOIA, TEMPERATURA, UMIDADE, SENSOR_SOLO, CONDICAO_SOLO};