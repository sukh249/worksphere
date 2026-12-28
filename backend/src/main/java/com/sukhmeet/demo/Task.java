package com.sukhmeet.demo;

import jakarta.persistence.*;

@Entity
@Table(name = "tasks")
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String title;
    private String assignee;
    private String status;
    private String blockedReason;

    protected Task() { }   // JPA needs an empty constructor

    public Task(String title, String assignee, String status) {
        this.title = title;
        this.assignee = assignee;
        this.status = status;
    }

    public Integer getId() { return id; }
    public String getTitle() { return title; }
    public String getAssignee() { return assignee; }
    public String getStatus() { return status; }
    public String getBlockedReason() { return blockedReason; }
    public void update(String status, String blockedReason) {
        this.status = status;
        this.blockedReason = blockedReason;
    }
}