package com.neurofleetx.repository;

import com.neurofleetx.entity.TrafficData;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TrafficRepository extends JpaRepository<TrafficData, Long> {
    List<TrafficData> findByLocationOrderByTimestampDesc(String location);

    // ⭐ NEW: Get traffic data after a certain timestamp
    List<TrafficData> findByTimestampGreaterThanOrderByTimestampDesc(Long timestamp);
}
