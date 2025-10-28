package com.example.demo.service;

import com.example.demo.dto.QuestionRequest;
import com.example.demo.entity.Question;
import com.example.demo.entity.Topic;
import com.example.demo.repository.QuestionRepository;
import com.example.demo.repository.TopicRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class QuestionService {

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private TopicRepository topicRepository;

    public List<Question> getQuestionsByTopicId(Long topicId) {
        return questionRepository.findByTopicId(topicId);
    }

    public Question getQuestionById(Long id) {
        return questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found with id: " + id));
    }

    public Question createQuestion(QuestionRequest request) {
        Topic topic = topicRepository.findById(request.getTopicId())
                .orElseThrow(() -> new RuntimeException("Topic not found with id: " + request.getTopicId()));

        Question question = new Question();
        question.setQuestionText(request.getQuestionText());
        question.setAnswer(request.getAnswer());
        question.setCodeExample(request.getCodeExample());
        question.setDifficulty(request.getDifficulty());
        question.setTopic(topic);

        return questionRepository.save(question);
    }

    public Question updateQuestion(Long id, QuestionRequest request) {
        Question question = getQuestionById(id);
        question.setQuestionText(request.getQuestionText());
        question.setAnswer(request.getAnswer());
        question.setCodeExample(request.getCodeExample());
        question.setDifficulty(request.getDifficulty());
        return questionRepository.save(question);
    }

    public void deleteQuestion(Long id) {
        Question question = getQuestionById(id);
        questionRepository.delete(question);
    }

    public List<Question> getAllQuestions() {
        return questionRepository.findAll();
    }
}

