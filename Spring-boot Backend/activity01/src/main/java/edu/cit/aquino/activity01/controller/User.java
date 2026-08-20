package edu.cit.aquino.activity01.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class User {

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserProfile(@PathVariable int userId) {
        for (Map.Entry<String, Integer> entry : Register.userIdDb.entrySet()) {
            if (entry.getValue() == userId) {
                Map<String, Object> response = new HashMap<>();
                response.put("userId", userId);
                response.put("username", entry.getKey());
                return ResponseEntity.ok(response);
            }
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found.");
    }
}