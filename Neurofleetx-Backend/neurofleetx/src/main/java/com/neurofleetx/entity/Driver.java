package com.neurofleetx.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "driver")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Driver {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long driverId;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String name;

    // Matches frontend: licenseNumber
    @Column(name = "license_no")
    private String licenseNo;

    // Matches frontend: contactNumber
    @Column(name = "phone")
    private String phone;

    private String email;

    private Double rating = 0.0;
    private Integer totalTrips = 0;

    // Matches frontend: experienceYears
    @Column(name = "experience_years")
    private Integer experienceYears;

    // Soft delete support
    private Boolean archived = false;

    private Long createdAt = System.currentTimeMillis();
}
