# Microservices Billing Application

Application micro-services pour la gestion des factures, produits et clients.

## Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                    ANGULAR FRONTEND (4200)                       │
└──────────────────────────┬───────────────────────────────────────┘
                           │
                           ▼
┌──────────────────────────────────────────────────────────────────┐
│                    SPRING CLOUD GATEWAY (8888)                   │
└───────┬───────────────────┬───────────────────┬──────────────────┘
        │                   │                   │
        ▼                   ▼                   ▼
┌──────────────┐   ┌──────────────┐   ┌────────────────┐
│   CUSTOMER   │   │  INVENTORY   │   │    BILLING     │
│   SERVICE    │   │   SERVICE    │   │    SERVICE     │
│   (8081)     │   │   (8082)     │   │    (8083)      │
└──────┬───────┘   └──────┬───────┘   └────────┬───────┘
       │                  │                    │
       └──────────────────┴────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────────┐
│               EUREKA DISCOVERY SERVICE (8761)                    │
└──────────────────────────────────────────────────────────────────┘
```

## Services

| Service | Port | Description |
|---------|------|-------------|
| discovery-service | 8761 | Eureka Server - Service Registry |
| config-service | 9999 | Spring Cloud Config Server |
| customer-service | 8081 | Gestion des clients |
| inventory-service | 8082 | Gestion des produits |
| billing-service | 8083 | Gestion des factures (OpenFeign) |
| gateway-service | 8888 | Spring Cloud Gateway |
| angular-frontend | 4200 | Interface utilisateur Angular |

## Démarrage

### 1. Démarrer les services dans l'ordre:

```bash
# Terminal 1 - Discovery Service
cd discovery-service
mvn spring-boot:run

# Terminal 2 - Config Service (attendre Eureka)
cd config-service
mvn spring-boot:run

# Terminal 3 - Customer Service
cd customer-service
mvn spring-boot:run

# Terminal 4 - Inventory Service
cd inventory-service
mvn spring-boot:run

# Terminal 5 - Billing Service
cd billing-service
mvn spring-boot:run

# Terminal 6 - Gateway Service
cd gateway-service
mvn spring-boot:run
```

### 2. Démarrer Angular

```bash
cd angular-frontend
npm install
npm start
```

## URLs

- **Eureka Dashboard**: http://localhost:8761
- **Gateway**: http://localhost:8888
- **Angular App**: http://localhost:4200
- **H2 Console Customer**: http://localhost:8081/h2-console
- **H2 Console Inventory**: http://localhost:8082/h2-console
- **H2 Console Billing**: http://localhost:8083/h2-console

## API Endpoints (via Gateway)

### Customers
- `GET http://localhost:8888/customer-service/customers`
- `GET http://localhost:8888/customer-service/customers/{id}`

### Products
- `GET http://localhost:8888/inventory-service/products`
- `GET http://localhost:8888/inventory-service/products/{id}`

### Bills
- `GET http://localhost:8888/billing-service/bills`
- `GET http://localhost:8888/billing-service/bills/{id}/full`

## Technologies

- **Backend**: Spring Boot 3.2, Spring Cloud 2023.0.0
- **Discovery**: Netflix Eureka
- **Gateway**: Spring Cloud Gateway
- **Communication**: OpenFeign
- **Database**: H2 (in-memory)
- **Frontend**: Angular 17, Bootstrap 5
