package ru.itmo.wp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import ru.itmo.wp.domain.Post;
import ru.itmo.wp.form.CommentForm;
import ru.itmo.wp.security.Guest;
import ru.itmo.wp.service.PostService;

import javax.servlet.http.HttpSession;
import javax.validation.Valid;

@Controller
public class PostPage extends Page {
    private final PostService postService;

    public PostPage(PostService postService) {
        this.postService = postService;
    }

    @Guest
    @GetMapping("/post/{id}")
    public String post(@PathVariable long id, Model model, HttpSession httpSession) {
        Post post = postService.findById(id);
        if (post == null) {
            putMessage(httpSession, "Post not found");
            return "redirect:/";
        }

        model.addAttribute("post", post);
        model.addAttribute("commentForm", new CommentForm());
        return "PostPage";
    }

    @PostMapping("/post/{id}")
    public String addComment(@PathVariable long id,
                             @Valid @ModelAttribute("commentForm") CommentForm commentForm,
                             BindingResult bindingResult,
                             Model model,
                             HttpSession httpSession) {
        Post post = postService.findById(id);
        if (post == null) {
            putMessage(httpSession, "Post not found");
            return "redirect:/";
        }

        if (bindingResult.hasErrors()) {
            model.addAttribute("post", post);
            return "PostPage";
        }

        postService.addComment(id, getUser(httpSession), commentForm.getText());
        putMessage(httpSession, "Comment added");
        return "redirect:/post/" + id;
    }
}