package com.lab2.authsystem.features.events.support;

import com.lab2.authsystem.features.events.model.Registration;

import java.util.List;

public interface RegistrationView {
    List<Registration> build(List<Registration> registrations);
}
