package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "users")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false)
    private String name;

    @Column(nullable=false, unique=true)
    private String username;

    @Column(nullable=false)
    private LocalDate dob;

    @Column(nullable=false)
    private Integer age;

    @Column(nullable=false)
    private String mobile;

    @Column(nullable=false)
    private String password;

    @Column(nullable=false)
    private String directorate;

    @Column(nullable=false)
    private String subdirectorate;
}
