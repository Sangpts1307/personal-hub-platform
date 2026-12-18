package com.sangrich.personal.modules.schedule;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ScheduleService {

    private final ScheduleRepository repository;

    public ScheduleService(ScheduleRepository repository) {
        this.repository = repository;
    }

    public List<ScheduleNote> findAll() {
        return repository.findAllByOrderByNoteDateAscIdDesc();
    }

    public ScheduleNote create(ScheduleNote note) {
        return repository.save(note);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
