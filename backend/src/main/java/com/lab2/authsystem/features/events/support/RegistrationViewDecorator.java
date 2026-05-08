package com.lab2.authsystem.features.events.support;

import com.lab2.authsystem.features.events.model.Registration;

import java.util.List;

public abstract class RegistrationViewDecorator implements RegistrationView {

    private final RegistrationView delegate;

    protected RegistrationViewDecorator(RegistrationView delegate) {
        this.delegate = delegate;
    }

    @Override
    public List<Registration> build(List<Registration> registrations) {
        return delegate.build(registrations);
    }
}
