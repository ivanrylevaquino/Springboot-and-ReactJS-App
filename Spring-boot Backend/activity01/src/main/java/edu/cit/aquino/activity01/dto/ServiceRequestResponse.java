package edu.cit.aquino.activity01.dto;

import edu.cit.aquino.activity01.model.ServiceRequest;

import java.time.LocalDateTime;

public class ServiceRequestResponse {
    private Long id;
    private String title;
    private String description;
    private String category;
    private LocalDateTime dateCreated;
    private String createdBy;

    public ServiceRequestResponse(ServiceRequest entity) {
        this.id = entity.getId();
        this.title = entity.getTitle();
        this.description = entity.getDescription();
        this.category = entity.getCategory();
        this.dateCreated = entity.getDateCreated();
        this.createdBy = entity.getOwner().getUsername();
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public String getCategory() {
        return category;
    }

    public LocalDateTime getDateCreated() {
        return dateCreated;
    }

    public String getCreatedBy() {
        return createdBy;
    }
}
