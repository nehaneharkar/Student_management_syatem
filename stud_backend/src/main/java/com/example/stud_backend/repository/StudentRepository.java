package com.example.stud_backend.repository;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.stud_backend.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Integer> {

    Optional<Student> findById(Long id);

    boolean existsById(Long id);

    void deleteById(Long id);
     
    
}
