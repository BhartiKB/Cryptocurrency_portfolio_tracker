# Crypto Vault - Portfolio Manager & Tracker
**Full-Stack Academic Project | Spring Boot & React**

A professional-grade cryptocurrency tracking application designed for real-time portfolio management. This project demonstrates high availability through multi-source REST API integration and automated price forecasting.

## Technical Highlights (For Grading)
*   **API Resilience**: Implements a robust failover system. If **CoinGecko** hits a rate limit (HTTP 429), the system automatically gracefully degrades to **Coinlore** or **CryptoCompare**.
*   **Data Aggregation**: Consumes REST APIs from 5+ sources (CoinGecko, Coinlore, CryptoCompare, CoinPaprika, DexScreener).
*   **Predictive Analytics**: Features a weight-based price prediction engine for a 7-day outlook.
*   **Security & Architecture**: Built with a clean separation of concerns (Layered Architecture: Controller -> Service -> Model).

---

## Setup Instructions (Local Machine)

### 1. Prerequisites
*   **Java**: JDK 17 or higher
*   **Node.js**: v18.0+ and **npm**
*   **Database**: MySQL (Running on port 3306)

### 2. Database Configuration
1.  Create a database named `crypto_tracker` in your MySQL instance:
    ```sql
    CREATE DATABASE crypto_tracker;
    ```
2.  **Credentials**: Open `src/main/resources/application.properties` and ensure the username/password match your local MySQL setup:
    ```properties
    spring.datasource.username=root
    spring.datasource.password=YOUR_MYSQL_PASSWORD_HERE
    ```
    *Note: The project uses `${SPRING_DATASOURCE_PASSWORD:aaru1234}` as a placeholder default.*

### 3. Running the Backend
```bash
# From the project root
./mvnw spring-boot:run
```
*Wait for the console to say: "Started TrackerApplication in X seconds"*

### 4. Running the Frontend
```bash
cd frontend
npm install
npm start
```
*The app will automatically open at `http://localhost:3000`.*

---

## Project Structure
*   `src/main/java/.../service/PriceService.java`: The core logic for REST API consumption and failover handling.
*   `src/main/java/.../controller/`: Defines the REST API endpoints consumed by the React app.
*   `frontend/src/components/`: Modular React components for the Dashboard and Market Trends.
*   `render.yaml`: Configuration for cloud deployment (if required).

---

