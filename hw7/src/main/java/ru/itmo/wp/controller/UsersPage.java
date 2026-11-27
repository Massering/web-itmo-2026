package ru.itmo.wp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.service.UserService;

import javax.servlet.http.HttpSession;

@Controller
public class UsersPage extends Page {
    private final UserService userService;

    public UsersPage(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/users/all")
    public String users(Model model) {
        model.addAttribute("users", userService.findAll());
        return "UsersPage";
    }

    @PostMapping("/users/{id}/disable")
    public String disable(@PathVariable long id, HttpSession httpSession) {
        if (!isAdmin(httpSession)) {
            setMessage(httpSession, "Access denied");
            return "redirect:/users/all";
        }
        userService.updateDisabled(id, true);
        return "redirect:/users/all";
    }

    @PostMapping("/users/{id}/enable")
    public String enable(@PathVariable long id, HttpSession httpSession) {
        if (!isAdmin(httpSession)) {
            setMessage(httpSession, "Access denied");
            return "redirect:/users/all";
        }
        userService.updateDisabled(id, false);
        return "redirect:/users/all";
    }

    private boolean isAdmin(HttpSession httpSession) {
        User user = getUser(httpSession);
        return user != null && user.isAdmin();
    }
}
