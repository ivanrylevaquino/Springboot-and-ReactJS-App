package edu.cit.aquino.activity01.dto;

// Note there is deliberately NO userId / ownerId field here. The client
// cannot tell the server who a request belongs to — the backend decides
// that from the authenticated JWT (see ServiceRequestController).
public class ServiceRequestPayload {
    private String title;
    private String description;
    private String category;

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }
}
