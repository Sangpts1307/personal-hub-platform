package com.sangrich.personal.modules.system;

import com.sangrich.personal.common.ApiResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.env.Environment;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.Map;

@RestController
@RequestMapping("/api/system")
public class SystemController {

    private final Environment environment;
    private final boolean kafkaEnabled;

    public SystemController(
            Environment environment,
            @Value("${app.kafka.enabled:false}") boolean kafkaEnabled
    ) {
        this.environment = environment;
        this.kafkaEnabled = kafkaEnabled;
    }

    @GetMapping("/status")
    public ApiResponse<Map<String, Object>> status() {
        String[] profiles = environment.getActiveProfiles();
        String activeProfile = profiles.length > 0 ? String.join(", ", profiles) : "default (sqlite)";
        return ApiResponse.ok(Map.of(
                "service", "personal-hub-backend",
                "profile", activeProfile,
                "kafkaEnabled", kafkaEnabled,
                "javaVersion", System.getProperty("java.version")
        ));
    }
}
