package edu.cit.aquino.activity01;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;

@SpringBootApplication(exclude = {DataSourceAutoConfiguration.class})
public class Activity01Application {

    public static void main(String[] args) {
        SpringApplication.run(Activity01Application.class, args);
    }

}