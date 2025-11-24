package com.neurofleetx.service;

import com.neurofleetx.dto.TripCreateDTO;
import com.neurofleetx.entity.Driver;
import com.neurofleetx.entity.Trip;
import com.neurofleetx.entity.TripStatus;
import com.neurofleetx.entity.Vehicle;
import com.neurofleetx.repository.DriverRepository;
import com.neurofleetx.repository.TripRepository;
import com.neurofleetx.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TripService {

    @Autowired
    private TripRepository tripRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private DriverRepository driverRepository;

    public List<Trip> getAllTrips() {
        return tripRepository.findAll();
    }

    public Trip getTripById(Long id) {
        return tripRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Trip not found"));
    }

    public Trip createTrip(TripCreateDTO dto) {

        Vehicle vehicle = vehicleRepository.findById(dto.getVehicleId())
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));

        Driver driver = driverRepository.findById(dto.getDriverId())
                .orElseThrow(() -> new RuntimeException("Driver not found"));

        Trip trip = new Trip();
        trip.setVehicle(vehicle);
        trip.setDriver(driver);
        trip.setStartLocation(dto.getStartLocation());
        trip.setEndLocation(dto.getEndLocation());
        trip.setDistance(dto.getDistance());
        trip.setStatus(TripStatus.valueOf(dto.getStatus()));
        trip.setCreatedAt(System.currentTimeMillis());

        return tripRepository.save(trip);
    }

    // --- NEW: Full Update Method ---
    public Trip updateTrip(Long id, TripCreateDTO dto) {
        Trip trip = tripRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Trip not found"));

        Vehicle vehicle = vehicleRepository.findById(dto.getVehicleId())
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));

        Driver driver = driverRepository.findById(dto.getDriverId())
                .orElseThrow(() -> new RuntimeException("Driver not found"));

        trip.setVehicle(vehicle);
        trip.setDriver(driver);
        trip.setStartLocation(dto.getStartLocation());
        trip.setEndLocation(dto.getEndLocation());
        trip.setDistance(dto.getDistance());
        trip.setStatus(TripStatus.valueOf(dto.getStatus()));
        // Note: createdAt is not updated

        return tripRepository.save(trip);
    }

    public Trip updateTripStatus(Long id, String status) {
        Trip trip = tripRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Trip not found"));

        trip.setStatus(TripStatus.valueOf(status));
        return tripRepository.save(trip);
    }

    // --- NEW: Delete Method ---
    public void deleteTrip(Long id) {
        if (!tripRepository.existsById(id)) {
            throw new RuntimeException("Trip not found");
        }
        tripRepository.deleteById(id);
    }
}