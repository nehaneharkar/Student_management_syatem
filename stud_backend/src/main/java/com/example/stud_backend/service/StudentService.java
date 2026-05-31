package com.example.stud_backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.stud_backend.entity.Student;
import com.example.stud_backend.repository.StudentRepository;

@Service
public class StudentService {
    @Autowired
    private StudentRepository stud_repository;

    // Add student
    public String addStudent(Student student){
        stud_repository.save(student);
        return "New student added successfully";
    }
    
    // Get all students
    public List<Student> getAllStudents() {
        return stud_repository.findAll();
    }

    // UPDATE Student
    public Student updateStudent(int id, Student student) {
        Student existingStudent =stud_repository.findById(id).orElse(null);
            if(existingStudent != null) {
                existingStudent.setName(student.getName());
                existingStudent.setEmail(student.getEmail());
                existingStudent.setCourse(student.getCourse());
                return stud_repository.save(existingStudent);
        }

        return null;
    }
    // DELETE Student
   public void deleteStudent(int id) {

        if(stud_repository.existsById(id)) {

            stud_repository.deleteById(id);

        } else {

            throw new RuntimeException("Student not found");
        }
    }

}
