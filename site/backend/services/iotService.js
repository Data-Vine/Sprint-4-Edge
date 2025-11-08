
const fetch = require("node-fetch"); 

// URL da entidade no Orion
const ORION_URL =
  "http://158.23.57.10:1026/v2/entities/urn:ngsi-ld:Des:001";

// Headers
const FIWARE_HEADERS = {
  "fiware-service": "smart",
  "fiware-servicepath": "/",
  "Accept": "application/json",
};

/**
 * Busca os dados atuais do dispositivo IoT no Orion Context Broker
 */
async function getLeiturasIot() {
  console.log("[IoT] Consultando Orion em:", ORION_URL);

  const response = await fetch(ORION_URL, {
    method: "GET",
    headers: FIWARE_HEADERS,
  });

  console.log("[IoT] Orion respondeu status:", response.status);

  if (!response.ok) {
    throw new Error(`FIWARE retornou status ${response.status}`);
  }

  const entity = await response.json();

  // Extrair valores dos atributos
  const bpm = entity.bpm?.value ?? 0;
  const spo2 = entity.spo2?.value ?? 0;

  const velocidadeX =
    entity.velocidadeX?.value != null
      ? Number(entity.velocidadeX.value).toFixed(2)
      : "0.00";
  const velocidadeY =
    entity.velocidadeY?.value != null
      ? Number(entity.velocidadeY.value).toFixed(2)
      : "0.00";
  const velocidadeZ =
    entity.velocidadeZ?.value != null
      ? Number(entity.velocidadeZ.value).toFixed(2)
      : "0.00";

  return {
    bpm,
    spo2,
    velocidadeX,
    velocidadeY,
    velocidadeZ,
    atualizadoEm: new Date().toISOString(),
  };
}

module.exports = { getLeiturasIot };
