package com.sangrich.personal;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.io.File;

@SpringBootApplication
public class PersonalHubApplication {

    public static void main(String[] args) {
        // Ensure SQLite data directory exists before datasource initialization
        new File("data").mkdirs();
        SpringApplication.run(PersonalHubApplication.class, args);
    }
}
