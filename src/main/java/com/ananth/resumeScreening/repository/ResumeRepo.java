package com.ananth.resumeScreening.repository;

import com.ananth.resumeScreening.model.ResumeModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.RequestParam;

@Repository
public interface ResumeRepo extends JpaRepository<ResumeModel,Integer> {

    @Modifying
    @Transactional
    @Query(value = "TRUNCATE TABLE resume_model", nativeQuery = true)
    void truncateTable();
}
