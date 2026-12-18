package com.sangrich.personal.modules.schedule;

import com.sangrich.personal.common.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/schedule")
public class ScheduleController {

    private final ScheduleService service;

    public ScheduleController(ScheduleService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<ScheduleNote>> list() {
        return ApiResponse.ok(service.findAll());
    }

    @PostMapping
    public ApiResponse<ScheduleNote> create(@Valid @RequestBody ScheduleNote note) {
        return ApiResponse.ok("Created schedule note", service.create(note));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ApiResponse.ok("Deleted schedule note", null);
    }
}
