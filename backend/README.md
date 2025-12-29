# Online Banking Application - Backend

## Setup Instructions

1. **Database Configuration**
   - Create MySQL database: `CREATE DATABASE banking_db;`
   - Update credentials in `src/main/resources/application.properties`

2. **Build and Run**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

3. **Create Admin User**
   After first run, execute:
   ```sql
   INSERT INTO admins (email, password, created_date) 
   VALUES ('admin@bank.com', 'admin123', NOW());
   ```

## Default Admin Credentials
- Email: admin@bank.com
- Password: admin123

