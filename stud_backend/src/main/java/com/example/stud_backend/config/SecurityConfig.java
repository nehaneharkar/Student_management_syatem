package com.example.stud_backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

        http
            // .csrf(csrf -> csrf.disable())
            // .cors(cors -> {})
            // .authorizeHttpRequests(auth -> auth
            //         .requestMatchers("/user/**").permitAll()
            //         .requestMatchers("/students/**").permitAll() 
            //         // .requestMatchers("/students/addstudent/**").permitAll()
            //         // .requestMatchers("/students/getallstudents/**").permitAll()
            //         .anyRequest()
            //         .authenticated()
            // );
             // Disable CSRF
            .csrf(csrf -> csrf.disable())

            // Allow all requests
            .authorizeHttpRequests(auth -> auth
                .anyRequest().permitAll()
            );

        return http.build();
    }
    
}
