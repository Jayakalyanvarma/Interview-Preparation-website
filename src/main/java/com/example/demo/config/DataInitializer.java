package com.example.demo.config;

import com.example.demo.entity.User;
import com.example.demo.entity.Subject;
import com.example.demo.entity.Topic;
import com.example.demo.entity.Question;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.SubjectRepository;
import com.example.demo.repository.TopicRepository;
import com.example.demo.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SubjectRepository subjectRepository;

    @Autowired
    private TopicRepository topicRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Only initialize data if database is empty
        if (subjectRepository.count() == 0) {
            System.out.println("Database is empty. Initializing default data...");
            initializeDefaultData();
        } else {
            System.out.println("Database already contains data. Skipping initialization.");
        }

        // Create admin user if not exists
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@interview.com");
            admin.setPassword(passwordEncoder.encode("admin123"));

            Set<String> roles = new HashSet<>();
            roles.add("ADMIN");
            roles.add("USER");
            admin.setRoles(roles);

            userRepository.save(admin);
            System.out.println("Admin user created successfully!");
            System.out.println("Username: admin");
            System.out.println("Password: admin123");
        }
    }

    private void initializeDefaultData() {
        System.out.println("Loading default subjects, topics, and questions...");
        // This method will be called only once when database is empty
        // Data will persist and won't be re-inserted on restart
    }
}

