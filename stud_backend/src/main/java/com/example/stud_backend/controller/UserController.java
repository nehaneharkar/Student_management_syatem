package com.example.stud_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.stud_backend.entity.User;
import com.example.stud_backend.repository.UserRepository;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import jakarta.servlet.http.Cookie;


@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/user")
public class UserController {
    @Autowired
    private UserRepository user_repo;
    private final BCryptPasswordEncoder encoder=new BCryptPasswordEncoder();
     
    //register
    @PostMapping("/register")
    public String register(@RequestBody User user)
    {
        User existing=user_repo.findByEmail(user.getEmail());
        if(existing!=null)
        {return "email already exist";}
        user.setPassword(encoder.encode(user.getPassword()));
        user_repo.save(user);
        return "Registerd successfully";
    }
    //login-create HTTP session ans Stores email in session

    @PostMapping("/login")
    public String login(@RequestBody User reqUser,HttpServletRequest request)
    {
        User dbUser=user_repo.findByEmail(reqUser.getEmail());
        if(dbUser==null) return "Invalid email";
        boolean matches=encoder.matches(reqUser.getPassword(),dbUser.getPassword());
        if(!matches) return "wrong password";
        //create session
        HttpSession session=request.getSession(true);
        session.setAttribute("userEmail",dbUser.getEmail());
        session.setAttribute("userId",dbUser.getId());
        System.out.println(dbUser.getEmail());
        return "Login successfully";
    }
    //check current logged in user(return email or null)
    @GetMapping("/me")
    public Object me(HttpServletRequest request)
    {
        HttpSession session=request.getSession(false);
        if(session==null) return null;
        return session.getAttribute("userEmail");
    }
    //logout-invalidate session and clear cookie
    @PostMapping("/logout")
    public String  logout(HttpServletRequest request,HttpServletResponse response)
    {
          HttpSession session=request.getSession(false);
          if(session!=null)
            session.invalidate();
        //clear cookie on client by sending expired JSESSIONID
        Cookie cookie=new Cookie("JSESSIONID", null);
        cookie.setPath("/");
        cookie.setHttpOnly(true);
        cookie.setMaxAge(0);
        response.addCookie(cookie);
        return "logged out";
    }

    
}
