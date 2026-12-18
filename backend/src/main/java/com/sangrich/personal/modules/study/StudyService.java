package com.sangrich.personal.modules.study;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;

@Service
public class StudyService {

    private final StudyRepository repository;

    public StudyService(StudyRepository repository) {
        this.repository = repository;
    }

    public List<StudyTopic> findAll() {
        return repository.findAllByOrderByCompletedAscIdDesc();
    }

    public StudyTopic create(StudyTopic topic) {
        return repository.save(topic);
    }

    public StudyTopic toggle(Long id) {
        StudyTopic topic = repository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Study topic not found: " + id));
        topic.setCompleted(!topic.isCompleted());
        return repository.save(topic);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
