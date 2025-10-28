package com.example.demo.dto;

import com.example.demo.entity.Question;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import lombok.Data;

@Data
public class QuestionRequest {
    @NotBlank(message = "Question text is required")
    private String questionText;
    
    @NotBlank(message = "Answer is required")
    private String answer;
    
    private String codeExample;
    
    @NotNull(message = "Topic ID is required")
    private Long topicId;
    
    private Question.DifficultyLevel difficulty = Question.DifficultyLevel.MEDIUM;
}

