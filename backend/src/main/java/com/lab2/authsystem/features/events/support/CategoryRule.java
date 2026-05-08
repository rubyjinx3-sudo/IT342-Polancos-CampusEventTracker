package com.lab2.authsystem.features.events.support;

public interface CategoryRule {
    boolean matches(String title);
    String getCategory();
}
