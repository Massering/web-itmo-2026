package ru.itmo.wp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import ru.itmo.wp.domain.Post;
import ru.itmo.wp.domain.Role;
import ru.itmo.wp.security.AnyRole;
import ru.itmo.wp.service.UserService;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

import javax.servlet.http.HttpSession;
import javax.validation.Valid;

@Controller
public class WritePostPage extends Page {
    private final UserService userService;

    public WritePostPage(UserService userService) {
        this.userService = userService;
    }

    @AnyRole({Role.Name.WRITER, Role.Name.ADMIN})
    @GetMapping("/writePost")
    public String writePostGet(Model model) {
        model.addAttribute("post", new Post());
        return "WritePostPage";
    }

    @AnyRole({Role.Name.WRITER, Role.Name.ADMIN})
    @PostMapping("/writePost")
    public String writePostPost(@Valid @ModelAttribute("post") Post post,
                                BindingResult bindingResult,
                                HttpSession httpSession) {
        List<String> tagNames = parseTags(post.getTagsText());
        if (tagNames == null) {
            bindingResult.rejectValue("tagsText", "tags.invalid", "Tags must contain only Latin letters");
        }

        if (bindingResult.hasErrors()) {
            return "WritePostPage";
        }

        userService.writePost(getUser(httpSession), post, tagNames);
        putMessage(httpSession, "You published new post");

        return "redirect:/myPosts";
    }

    private List<String> parseTags(String tagsText) {
        if (tagsText == null || tagsText.trim().isEmpty()) {
            return new ArrayList<>();
        }

        Set<String> result = new LinkedHashSet<>();
        for (String tag : tagsText.trim().split("\\s+")) {
            if (!tag.matches("[a-zA-Z]+")) {
                return null;
            }
            result.add(tag);
        }

        return new ArrayList<>(result);
    }
}
