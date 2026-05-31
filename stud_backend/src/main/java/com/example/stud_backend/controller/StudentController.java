package com.example.stud_backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.stud_backend.entity.Student;
import com.example.stud_backend.service.StudentService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:3000")
public class StudentController {

    @Autowired
    private StudentService stud_service;

    // Add student
    @PostMapping("/addstudent")
    public String addStudent(@RequestBody Student student) {
        return stud_service.addStudent(student);
    }

    // Get all students
    @GetMapping("/getallstudents")
    public List<Student> getAllStudents() {
        return stud_service.getAllStudents();
    }

    // Update student
    @PutMapping("/updatestudent/{id}")
        public Student updateStudent(
        @PathVariable int id,
        @RequestBody Student student) {

        return stud_service.updateStudent(id, student);
    }

    // Delete student
    @DeleteMapping("/deletestudent/{id}")
    public String deleteStudent(@PathVariable int id) {
        stud_service.deleteStudent(id);
        return "Student Deleted Successfuly";
}
}

