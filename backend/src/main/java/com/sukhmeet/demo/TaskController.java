package com.sukhmeet.demo;

import java.util.ArrayList;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final List<Task> tasks = new ArrayList<>();

    @GetMapping
    public List<Task> getTasks() {
        return tasks;
    }

    @PostMapping
    public ResponseEntity<Task> addTask(@RequestBody Task request) {
        if (request.title() == null || request.title().isBlank()) {
            return ResponseEntity.badRequest().build();
        }
        Task task = new Task(tasks.size() + 1, request.title(), request.assignee(), "TODO");
        tasks.add(task);
        return ResponseEntity.status(HttpStatus.CREATED).body(task);
    }
}