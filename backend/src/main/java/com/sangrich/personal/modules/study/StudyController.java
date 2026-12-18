package com.sangrich.personal.modules.study;

import com.sangrich.personal.common.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/study")
public class StudyController {

    private final StudyService service;

    public StudyController(StudyService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<StudyTopic>> list() {
        return ApiResponse.ok(service.findAll());
    }

    @PostMapping
    public ApiResponse<StudyTopic> create(@Valid @RequestBody StudyTopic topic) {
        return ApiResponse.ok("Created study topic", service.create(topic));
    }

    @PatchMapping("/{id}/toggle")
    public ApiResponse<StudyTopic> toggle(@PathVariable Long id) {
        return ApiResponse.ok(service.toggle(id));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ApiResponse.ok("Deleted study topic", null);
    }
}
