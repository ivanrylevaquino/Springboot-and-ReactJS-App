package edu.cit.aquino.activity01.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class Register {

    public static final ConcurrentHashMap<String, String> userDb = new ConcurrentHashMap<>();
    public static final ConcurrentHashMap<String, Integer> userIdDb = new ConcurrentHashMap<>();
    private static final AtomicInteger idCounter = new AtomicInteger(0);

    public static class RegisterRequest {
        private String username;
        private String password;

        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    @PostMapping("/register")
    public ResponseEntity<?> processRegister(@RequestBody RegisterRequest request) {
        if (userDb.containsKey(request.getUsername())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                                 .body("Username already exists!");
        }

        int newId = idCounter.incrementAndGet();
        userDb.put(request.getUsername(), request.getPassword());
        userIdDb.put(request.getUsername(), newId);

        return ResponseEntity.ok("Registration successful!");
    }
}