package com.neurofleetx.dto;

import lombok.Data;

@Data
public class TripCreateDTO {
    private Long vehicleId;
    private Long driverId;
    private String startLocation;
    private String endLocation;
    private Double distance;
    private String status;
}
