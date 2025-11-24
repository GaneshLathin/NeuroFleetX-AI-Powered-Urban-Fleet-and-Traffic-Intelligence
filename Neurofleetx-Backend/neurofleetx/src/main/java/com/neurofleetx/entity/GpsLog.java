package com.neurofleetx.entity;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "gps_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class GpsLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long gpsId;

    @ManyToOne
    @JoinColumn(name = "vehicle_id", nullable = false)
    private Vehicle vehicle;
    @Column(name = "junction_id")
    private Long junctionId;

    @Column(name = "timestamp")
    private LocalDateTime timestamp;

    private Double latitude;
    private Double longitude;
    private Double speed;
}
