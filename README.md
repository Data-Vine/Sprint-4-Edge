# Sprint-4-Edge – Data-Vine

## 🧑‍💻 Integrantes

- Alexandre Wesley – 561622  
- João Stellare – 565813  
- Kauê de Almeida Pena – 564211  

Grupo: **Data-Vine**  
Turma: **1ESPF**

---

## 📌 Descrição do Projeto

Este projeto implementa uma PoC de **monitoramento físico em tempo quase real** integrada de ponta a ponta:

- **ESP32 (Wokwi)** simulando sinais vitais e movimento
- **FIWARE** em VM (Orion, IoT Agent, Mosquitto, Mongo, STH-Comet)
- **API Node/Express** lendo dados do Orion
- **Site Copa PassaBola** exibindo os dados em um painel de monitoramento

Cenário: acompanhar BPM, SpO₂ e movimento de atletas de um time inscrito na Copa PassaBola, usando uma arquitetura moderna de **Edge + IoT + FIWARE + frontend web**.

---

## 🏗 Arquitetura da Solução

**Fluxo resumido:**

1. **ESP32 (Wokwi)** publica via MQTT para o broker Mosquitto da VM:
   - `/TEF/des001/attrs/bpm`
   - `/TEF/des001/attrs/spo2`
   - `/TEF/des001/attrs/velocidadeX`
   - `/TEF/des001/attrs/velocidadeY`
   - `/TEF/des001/attrs/velocidadeZ`
2. **IoT Agent UL** recebe os tópicos e atualiza a entidade `urn:ngsi-ld:Des:001` no Orion.
3. **Orion Context Broker** mantém os últimos valores dos atributos.
4. **Backend (Node/Express)** expõe `GET /api/iot/status`, que consulta o Orion e devolve um JSON com bpm, SpO₂ e velocidades.
5. **Frontend (Copa PassaBola)** consome `/api/iot/status` a cada 2s e exibe o painel de monitoramento físico na página **Minhas Inscrições**.

---

## 📂 Estrutura do Repositório

- `iot/`
  - Código do **ESP32 / Wokwi** (`sketch.ino`)
  - Collection **Postman** (`Fiware DataVine+Cabrini.postman_collection.json`)
- `fiware/`
  - Referência ao stack FIWARE utilizado na VM (docker-compose do professor Cabrini)
- `site/backend/`
  - `server.js` – API Node/Express
  - `routes/iot.js` – rota `GET /api/iot/status`
  - `services/iotService.js` – integração com o Orion
- `site/frontend/`
  - Aplicação **Copa PassaBola**
  - Componente `PainelIot` consumindo `/api/iot/status`
- `docs/`
  - Prints da simulação no Wokwi
  - Prints do painel IoT no site

---

## ⚙️ Configurações Principais

### ESP32 / Wokwi

```cpp
const char* default_SSID = "Wokwi-GUEST";
const char* default_PASSWORD = "";

const char* default_BROKER_MQTT = "<IP_PUBLICO_DA_VM>";
const int default_BROKER_PORT = 1883;

const char* TOPICO_SUBSCRIBE   = "/TEF/des001/cmd";
const char* TOPICO_BPM         = "/TEF/des001/attrs/bpm";
const char* TOPICO_SPO2        = "/TEF/des001/attrs/spo2";
const char* TOPICO_VELOCIDADEX = "/TEF/des001/attrs/velocidadeX";
const char* TOPICO_VELOCIDADEY = "/TEF/des001/attrs/velocidadeY";
const char* TOPICO_VELOCIDADEZ = "/TEF/des001/attrs/velocidadeZ";
const char* ID_MQTT = "des001";
```

### Backend → FIWARE

A API do backend expõe:

- `GET /api/iot/status`

Que:

- Consulta o Orion na VM em:

      http://<IP_PUBLICO_DA_VM>:1026/v2/entities/urn:ngsi-ld:Des:001

- Utiliza os headers obrigatórios:

      fiware-service: smart
      fiware-servicepath: /

- Retorna um JSON no formato:

      {
        "bpm": 78,
        "spo2": 97,
        "velocidadeX": "0.12",
        "velocidadeY": "0.03",
        "velocidadeZ": "0.45",
        "atualizadoEm": "2025-10-25T12:34:56.000Z"
      }

---

### Frontend → Backend

No frontend, é utilizada variável de ambiente:

    VITE_API_URL=http://localhost:5001

O componente `PainelIot`:

- consome:

      GET /api/iot/status

- atualiza automaticamente a cada 2 segundos
- exibe os dados em cards com alerta de BPM, barra de SpO₂ e eixos X/Y/Z.

---

## 🚀 Como Executar

1. **Subir FIWARE na VM**
   - Clonar o repositório do stack FIWARE (Cabrini)
   - Executar:
     
         sudo docker-compose up -d
     
   - Verificar serviços com:
     
         sudo docker ps
     
   - Liberar as portas no firewall/NSG da VM:
     - `1883` (Mosquitto)
     - `4041` (IoT Agent)
     - `1026` (Orion)

2. **Provisionar no Postman**
   - Importar `Fiware DataVine+Cabrini.postman_collection.json`
   - Criar Service Group com `apikey: TEF` e `resource: /TEF`
   - Provisionar o device `des001`
   - Confirmar com `GET /iot/devices` e `GET /v2/entities/urn:ngsi-ld:Des:001`

3. **Rodar o Wokwi**
   - Abrir o projeto do ESP32
   - Ajustar `default_BROKER_MQTT` com o IP público da VM
   - Iniciar a simulação
   - Verificar no Serial Monitor o envio dos dados

4. **Iniciar o Backend**
   - Entrar em `site/backend`
   - Executar:
     
         npm install
         npm run dev
     
   - Testar:
     
         GET http://localhost:5001/api/iot/status

5. **Iniciar o Frontend**
   - Entrar em `site/frontend`
   - Definir em `.env.local`:
     
         VITE_API_URL=http://localhost:5001
     
   - Executar:
     
         npm install
         npm run dev

6. **Visualizar a Integração**
   - Acessar a aplicação web Copa PassaBola
   - Ir até a página **"Minhas Inscrições"**
   - Ver o painel IoT exibindo os dados enviados pelo ESP32/Wokwi via FIWARE.

## 📸 Evidências da PoC

### Painel IoT integrado ao site

![Painel de monitoramento IoT na página "Minhas Inscrições"](docs/painel-site.jpg)

### Simulação do ESP32 no Wokwi

![Simulação do ESP32 no Wokwi enviando dados para o FIWARE](docs/wokwi-simulacao.jpg)

---

## 🎥 Vídeo da Demonstração

Assista à demonstração completa da integração IoT:

https://youtu.be/zTx-0x3pRFU

