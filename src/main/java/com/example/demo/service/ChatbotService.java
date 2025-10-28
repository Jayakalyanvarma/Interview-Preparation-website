package com.example.demo.service;

import com.example.demo.dto.ChatRequest;
import com.example.demo.dto.ChatResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ChatbotService {

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    @Value("${gemini.api.url}")
    private String geminiApiUrl;

    private final WebClient webClient;

    public ChatbotService(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder.build();
    }

    public Mono<ChatResponse> getChatResponse(ChatRequest request) {
        String prompt = buildPrompt(request);
        
        Map<String, Object> requestBody = new HashMap<>();
        Map<String, Object> content = new HashMap<>();
        Map<String, String> parts = new HashMap<>();
        parts.put("text", prompt);
        content.put("parts", Collections.singletonList(parts));
        requestBody.put("contents", Collections.singletonList(content));

        return webClient.post()
                .uri(geminiApiUrl + "?key=" + geminiApiKey)
                .header("Content-Type", "application/json")
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(Map.class)
                .map(response -> {
                    try {
                        List<Map<String, Object>> candidates = (List<Map<String, Object>>) response.get("candidates");
                        if (candidates != null && !candidates.isEmpty()) {
                            Map<String, Object> content1 = (Map<String, Object>) candidates.get(0).get("content");
                            List<Map<String, String>> parts1 = (List<Map<String, String>>) content1.get("parts");
                            if (parts1 != null && !parts1.isEmpty()) {
                                String text = parts1.get(0).get("text");
                                return new ChatResponse(text);
                            }
                        }
                        return new ChatResponse("Sorry, I couldn't generate a response.");
                    } catch (Exception e) {
                        return new ChatResponse("Error processing response: " + e.getMessage());
                    }
                })
                .onErrorResume(e -> Mono.just(new ChatResponse("Error: " + e.getMessage())));
    }

    private String buildPrompt(ChatRequest request) {
        String basePrompt = "You are an expert interview preparation assistant. ";
        
        if (request.getSubject() != null && !request.getSubject().isEmpty()) {
            basePrompt += "Answer the following question related to " + request.getSubject() + " for interview preparation: ";
        } else {
            basePrompt += "Answer the following interview preparation question: ";
        }
        
        return basePrompt + request.getMessage();
    }
}

