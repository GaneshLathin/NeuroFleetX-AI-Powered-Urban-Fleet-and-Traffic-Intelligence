package com.neurofleetx.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "trip")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Trip {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long tripId;

    @ManyToOne
    @JoinColumn(name = "vehicle_id", nullable = false)
    private Vehicle vehicle;

    @ManyToOne
    @JoinColumn(name = "driver_id", nullable = false)
    private Driver driver;

    private String startLocation;
    private String endLocation;

    private Long startTime;
    private Long endTime;
    private Long eta;

    private Double distance;
    private Double fuelConsumed;

    @Enumerated(EnumType.STRING)
    private TripStatus status = TripStatus.PENDING;

    private Long createdAt = System.currentTimeMillis();
}
