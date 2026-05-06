# JurisFlow — Sistema de Processos Judiciais

Sistema fullstack para cadastro e gerenciamento de processos judiciais.

## Tecnologias

- **Frontend:** React 18 + Vite
- **Backend:** Laravel 13 (PHP 8.4)
- **Banco de dados:** MySQL 8.0
- **Containerização:** Docker + Docker Compose

---

## ▶️ Como rodar o projeto

### Pré-requisitos

- [Docker](https://www.docker.com/get-started) instalado e rodando

### Passo a passo

**1. Clone o repositório**
```bash
git clone <url-do-repositorio>
cd jurisflow
```

**2. Suba tudo com um único comando**
```bash
docker compose up --build
```

Aguarde todos os serviços subirem. O backend conecta ao banco e roda as migrations automaticamente.

**3. Acesse o sistema**

| Serviço | URL |
|---------|-----|
| Frontend (React) | http://localhost:5173 |
| Backend (API Laravel) | http://localhost:8000/api |
| Banco de dados | localhost:3306 |

---

## 📁 Estrutura do projeto

```
jurisflow/
├── docker-compose.yml
├── docker/
│   └── nginx/
│       └── default.conf      # Configuração Nginx + CORS
├── backend/                  # API Laravel
│   ├── app/Http/Controllers/ # ProcessoControler, AndamentoController
│   ├── app/Http/Requests/    # Validações
│   ├── app/Http/Resources/   # Formatação das respostas
│   ├── app/Models/           # Processo, Andamento
│   ├── routes/api.php        # Rotas da API
│   └── database/migrations/  # Migrations
└── frontend/                 # React + Vite
    └── src/
        ├── components/       # ProcessoList, ProcessoForm, AndamentosModal, Toast
        └── services/api.js   # Chamadas à API
```

---

## 📡 Endpoints da API

### Processos

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/users` | Listar processos (paginado, 3 por página) |
| GET | `/api/users?current_page=2` | Página específica |
| POST | `/api/users` | Criar processo |
| GET | `/api/users/{id}` | Buscar processo |
| PUT | `/api/users/{id}` | Editar processo |
| DELETE | `/api/users/{id}` | Excluir processo |

### Andamentos

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/users/{id}/andamentos` | Listar andamentos do processo |
| POST | `/api/users/{id}/andamentos` | Criar andamento |
| GET | `/api/users/{id}/andamentos/{and_id}` | Buscar andamento |
| PUT | `/api/users/{id}/andamentos/{and_id}` | Editar andamento |
| DELETE | `/api/users/{id}/andamentos/{and_id}` | Excluir andamento |

---

## ⚙️ Regras de negócio

- Ao cadastrar um processo com **UF = MG**: exibe `"Processo de MG criado com sucesso"`
- Para qualquer outro estado: exibe `"Processo fora de MG criado com sucesso"`
- Ao excluir um processo, todos os seus andamentos são **excluídos automaticamente** (cascade)
- O campo `numero_processo` é **único** no banco

---

## 🛑 Parar os containers

```bash
docker compose down
```

Para parar **e apagar os dados do banco**:
```bash
docker compose down -v
```
