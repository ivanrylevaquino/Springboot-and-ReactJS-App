package edu.cit.aquino.activity01;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// Note: the DataSourceAutoConfiguration exclusion that used to be here has
// been removed. The old version disabled the datasource entirely because
// nothing was actually using JPA yet. Now that AppUser and ServiceRequest
// are real @Entity classes persisted via Spring Data JPA, the app needs a
// live MySQL connection (see application.properties) to start.
@SpringBootApplication
public class Activity01Application {

    public static void main(String[] args) {
        SpringApplication.run(Activity01Application.class, args);
    }

}