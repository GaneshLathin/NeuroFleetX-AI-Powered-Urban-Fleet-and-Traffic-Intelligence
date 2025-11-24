package com.neurofleetx.service;

import com.neurofleetx.dto.VehicleDTO;
import com.neurofleetx.entity.Vehicle;
import com.neurofleetx.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class VehicleService {

    @Autowired
    private VehicleRepository vehicleRepository;

    public List<VehicleDTO> getAllVehicles() {
        return vehicleRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public VehicleDTO getVehicleById(Long id) {
        return vehicleRepository.findById(id)
                .map(this::convertToDTO)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));
    }

    public VehicleDTO createVehicle(Vehicle vehicle) {
        Vehicle saved = vehicleRepository.save(vehicle);
        return convertToDTO(saved);
    }

    public VehicleDTO updateVehicle(Long id, Vehicle vehicle) {
        Vehicle existing = vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));

        existing.setRegistrationNo(vehicle.getRegistrationNo());
        existing.setVehicleType(vehicle.getVehicleType());
        existing.setFuelType(vehicle.getFuelType());
        existing.setStatus(vehicle.getStatus());
        existing.setFuelLevel(vehicle.getFuelLevel());

        // ✅ FIX: You FORGOT THIS earlier
        existing.setTotalDistance(vehicle.getTotalDistance());

        // If driver update exists
        existing.setDriver(vehicle.getDriver());

        return convertToDTO(vehicleRepository.save(existing));
    }

    public void deleteVehicle(Long id) {
        vehicleRepository.deleteById(id);
    }

    private VehicleDTO convertToDTO(Vehicle vehicle) {
        return new VehicleDTO(
                vehicle.getVehicleId(),
                vehicle.getRegistrationNo(),
                vehicle.getVehicleType(),
                vehicle.getFuelType(),
                vehicle.getStatus().name(),
                vehicle.getFuelLevel(),
                vehicle.getTotalDistance()
        );
    }
}
