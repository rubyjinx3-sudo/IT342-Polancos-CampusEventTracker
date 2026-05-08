package com.lab2.authsystem.features.auth.support;

import com.lab2.authsystem.features.auth.dto.UserResponse;
import com.lab2.authsystem.features.auth.model.User;
import org.springframework.stereotype.Component;

@Component
public class UserProfileAdapter implements UserViewAdapter<UserResponse> {

    @Override
    public UserResponse adapt(User user) {
        return new UserResponse(
            user.getUserId(),
            user.getFullName(),
            user.getEmail(),
            user.getRole().name(),
            user.getCreatedAt(),
            user.getLastLogin()
        );
    }
}
