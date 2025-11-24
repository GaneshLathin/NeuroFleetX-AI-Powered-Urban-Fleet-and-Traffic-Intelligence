package com.neurofleetx.controller;

import com.neurofleetx.dto.DriverLocationUpdateRequest;
import com.neurofleetx.dto.FleetStatusDTO;
import com.neurofleetx.entity.GpsLog;
import com.neurofleetx.entity.Vehicle;
import com.neurofleetx.repository.VehicleRepository;
import com.neurofleetx.service.GpsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/gps")
@CrossOrigin("*")
public class GpsController {

    @Autowired
    private GpsService gpsService;

    @Autowired
    private VehicleRepository vehicleRepository;

    // Standard Hardware GPS Log
    @PostMapping("/log")
    public ResponseEntity<GpsLog> logGps(
            @RequestParam Long vehicleId,
            @RequestParam Double latitude,
            @RequestParam Double longitude,
            @RequestParam Double speed) {
        return ResponseEntity.ok(gpsService.createGpsLog(vehicleId, latitude, longitude, speed));
    }

    // --- NEW: Driver Manual Check-in ---
    @PostMapping("/log-location")
    public ResponseEntity<?> logLocationByName(
            @RequestParam String registrationNo,
            @RequestParam String location,
            @RequestParam Double speed) {

        try {
            GpsLog log = gpsService.createLogByText(registrationNo, location, speed);
            return ResponseEntity.ok(log);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }


    @GetMapping("/vehicle/{vehicleId}")
    public ResponseEntity<List<GpsLog>> getVehicleLocation(@PathVariable Long vehicleId) {
        return ResponseEntity.ok(gpsService.getVehicleLocation(vehicleId));
    }

    @GetMapping("/fleet-live")
    public ResponseEntity<List<FleetStatusDTO>> getFleetLiveStatus() {
        return ResponseEntity.ok(gpsService.getFleetStatus());
    }
}