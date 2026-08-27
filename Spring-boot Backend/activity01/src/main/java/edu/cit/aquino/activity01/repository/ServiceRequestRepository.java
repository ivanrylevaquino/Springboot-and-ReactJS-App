package edu.cit.aquino.activity01.repository;

import edu.cit.aquino.activity01.model.ServiceRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, Long> {

    // Only ever return requests belonging to the given username.
    // Scoping the query itself (rather than fetching by id and checking
    // ownership afterwards) means it's impossible to accidentally leak
    // another user's row from this repository.
    List<ServiceRequest> findByOwner_UsernameOrderByDateCreatedDesc(String username);

    Optional<ServiceRequest> findByIdAndOwner_Username(Long id, String username);
}
