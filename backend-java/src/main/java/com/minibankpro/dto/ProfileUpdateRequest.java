package com.minibankpro.dto;import jakarta.validation.constraints.*;public record ProfileUpdateRequest(@Email @NotBlank String email,@NotBlank String phone,@NotBlank String address){}
