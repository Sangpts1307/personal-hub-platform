package com.sangrich.personal.modules.study;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudyRepository extends JpaRepository<StudyTopic, Long> {
    List<StudyTopic> findAllByOrderByCompletedAscIdDesc();
}
