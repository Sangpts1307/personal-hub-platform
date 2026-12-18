package com.sangrich.personal.modules.schedule;

import com.sangrich.personal.common.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

@Entity
@Table(name = "schedule_notes")
public class ScheduleNote extends BaseEntity {

    @NotBlank
    @Column(nullable = false)
    private String title;

    @Column(length = 2000)
    private String content;

    @NotNull
    @Column(nullable = false)
    private LocalDate noteDate = LocalDate.now();

    private String timeSlot;

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public LocalDate getNoteDate() {
        return noteDate;
    }

    public void setNoteDate(LocalDate noteDate) {
        this.noteDate = noteDate;
    }

    public String getTimeSlot() {
        return timeSlot;
    }

    public void setTimeSlot(String timeSlot) {
        this.timeSlot = timeSlot;
    }
}
