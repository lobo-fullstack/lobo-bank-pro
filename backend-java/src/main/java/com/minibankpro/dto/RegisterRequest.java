package com.minibankpro.dto;import jakarta.validation.constraints.*;import java.time.LocalDate;
public record RegisterRequest(@NotBlank String fullName,@NotBlank String cpf,@Email @NotBlank String email,@NotBlank String phone,@NotBlank @Size(min=4) String password,@NotBlank String address,@NotNull LocalDate birthDate,String accountType){}
