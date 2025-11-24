package com.neurofleetx.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "maintenance_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MaintenanceLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long maintenanceId;

    @ManyToOne
    @JoinColumn(name = "vehicle_id", nullable = false)
    private Vehicle vehicle;

    private String maintenanceType;
    private Double cost;
    private String description;
    private Long maintenanceDate;
    private Long createdAt = System.currentTimeMillis();
}
