package com.lab2.authsystem.features.auth.support;

import com.lab2.authsystem.features.auth.model.User;

public interface UserViewAdapter<T> {
    T adapt(User user);
}
