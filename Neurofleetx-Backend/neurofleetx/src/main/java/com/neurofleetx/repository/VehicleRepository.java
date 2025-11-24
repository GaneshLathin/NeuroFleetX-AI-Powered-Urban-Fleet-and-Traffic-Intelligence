package com.neurofleetx.repository;
import com.neurofleetx.entity.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    List<Vehicle> findByStatus(String status);
    Vehicle findByDriverEmail(String email);
    Vehicle findByRegistrationNo(String registrationNo);


}
