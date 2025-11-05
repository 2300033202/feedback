package com.example.grievanceportal.dto;

public record StatusUpdateRequest(
    String status,
    String comment
) {}