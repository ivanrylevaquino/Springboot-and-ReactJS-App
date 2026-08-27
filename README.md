# Springboot-and-ReactJS-App
### A generic app with a Springboot backend and ReactJS frontend

## Running the project: 

#### Get the database ready
- ###### Add a user with the exact credetials below to your MySQL or MariaDB runtime.
```
CREATE USER 'l23y19w08'@'localhost' IDENTIFIED BY 'zxc123!@#';
GRANT ALL PRIVILEGES ON activity01_db.* TO'l23y19w08'@'localhost';
FLUSH PRIVILEGES;
```
- ###### Configure activity01_db.sql in your MariaDB or MySQL.
  
#### Run the Spring-boot backend
```
cd "Springboot-and-ReactJS\Spring-boot Backend\activity01"
mvnw.cmd spring-boot:run
```
  
#### Run the ReactJS frontend
```
cd "Springboot-and-ReactJS\ReactJS Frontend"
npm run dev
```




