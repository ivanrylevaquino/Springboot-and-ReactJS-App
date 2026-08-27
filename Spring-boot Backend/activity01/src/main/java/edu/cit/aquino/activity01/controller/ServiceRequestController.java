package edu.cit.aquino.activity01.controller;

import edu.cit.aquino.activity01.dto.ServiceRequestPayload;
import edu.cit.aquino.activity01.dto.ServiceRequestResponse;
import edu.cit.aquino.activity01.model.AppUser;
import edu.cit.aquino.activity01.model.ServiceRequest;
import edu.cit.aquino.activity01.repository.AppUserRepository;
import edu.cit.aquino.activity01.repository.ServiceRequestRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "http://localhost:5173")
public class ServiceRequestController {

    private final ServiceRequestRepository serviceRequestRepository;
    private final AppUserRepository appUserRepository;

    public ServiceRequestController(
            ServiceRequestRepository serviceRequestRepository,
            AppUserRepository appUserRepository
    ) {
        this.serviceRequestRepository = serviceRequestRepository;
        this.appUserRepository = appUserRepository;
    }

    // The one and only source of truth for "who is making this request".
    // Authentication is populated by JwtAuthFilter from the verified JWT —
    // it is impossible for a client to spoof this by sending a different
    // userId in the request body.
    private AppUser currentUser(Authentication authentication) {
        String username = authentication.getName();
        return appUserRepository.findByUsername(username).orElseThrow();
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody ServiceRequestPayload payload, Authentication authentication) {
        AppUser owner = currentUser(authentication);

        ServiceRequest serviceRequest = new ServiceRequest();
        serviceRequest.setTitle(payload.getTitle());
        serviceRequest.setDescription(payload.getDescription());
        serviceRequest.setCategory(payload.getCategory());
        serviceRequest.setOwner(owner);

        ServiceRequest saved = serviceRequestRepository.save(serviceRequest);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ServiceRequestResponse(saved));
    }

    @GetMapping
    public ResponseEntity<List<ServiceRequestResponse>> listMine(Authentication authentication) {
        String username = authentication.getName();

        List<ServiceRequestResponse> results = serviceRequestRepository
                .findByOwner_UsernameOrderByDateCreatedDesc(username)
                .stream()
                .map(ServiceRequestResponse::new)
                .toList();

        return ResponseEntity.ok(results);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getOne(@PathVariable Long id, Authentication authentication) {
        String username = authentication.getName();

        return serviceRequestRepository.findByIdAndOwner_Username(id, username)
                .<ResponseEntity<?>>map(sr -> ResponseEntity.ok(new ServiceRequestResponse(sr)))
                // Returning 404 (rather than 403) here avoids confirming to a
                // caller whether a request with that id even exists.
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Service request not found."));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(
            @PathVariable Long id,
            @RequestBody ServiceRequestPayload payload,
            Authentication authentication
    ) {
        String username = authentication.getName();

        return serviceRequestRepository.findByIdAndOwner_Username(id, username)
                .<ResponseEntity<?>>map(existing -> {
                    existing.setTitle(payload.getTitle());
                    existing.setDescription(payload.getDescription());
                    existing.setCategory(payload.getCategory());
                    ServiceRequest saved = serviceRequestRepository.save(existing);
                    return ResponseEntity.ok(new ServiceRequestResponse(saved));
                })
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Service request not found."));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id, Authentication authentication) {
        String username = authentication.getName();

        return serviceRequestRepository.findByIdAndOwner_Username(id, username)
                .map(existing -> {
                    serviceRequestRepository.delete(existing);
                    return ResponseEntity.ok("Service request deleted.");
                })
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Service request not found."));
    }
}
