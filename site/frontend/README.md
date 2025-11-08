# Frontend – Copa PassaBola (PoC IoT)

Este diretório aponta para o frontend utilizado na PoC de integração IoT + FIWARE.

O código completo do site Copa PassaBola está disponível em:

- **Repositório principal:** `https://github.com/Data-Vine/PassaBola/tree/main/frontend`  
  (backend de integração em `site/backend`)

O frontend consome a API desta PoC da seguinte forma:

- Usa a variável de ambiente:

      VITE_API_URL=http://localhost:5001

- Faz requisições para:

      GET /api/iot/status

exposta pelo backend em `site/backend`, exibindo um painel com BPM, SpO₂ e movimento na página **"Minhas Inscrições"**.
