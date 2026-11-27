package ru.itmo.wp.service;

import org.springframework.stereotype.Service;
import ru.itmo.wp.domain.Post;
import ru.itmo.wp.repository.PostRepository;
import org.springframework.transaction.annotation.Transactional;
import ru.itmo.wp.domain.Comment;
import ru.itmo.wp.domain.User;

import java.util.List;

@Service
public class PostService {
    private final PostRepository postRepository;

    public PostService(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    public List<Post> findAll() {
        return postRepository.findAllByOrderByCreationTimeDesc();
    }

    public Post findById(long id) {
        return postRepository.findById(id).orElse(null);
    }

    @Transactional
    public void addComment(long postId, User user, String text) {
        Post post = findById(postId);
        if (post == null) {
            return;
        }

        Comment comment = new Comment();
        comment.setText(text);
        comment.setUser(user);
        post.addComment(comment);

        postRepository.save(post);
    }
}
