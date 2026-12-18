package com.sangrich.personal.modules.schedule;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ScheduleRepository extends JpaRepository<ScheduleNote, Long> {
    List<ScheduleNote> findAllByOrderByNoteDateAscIdDesc();
}
