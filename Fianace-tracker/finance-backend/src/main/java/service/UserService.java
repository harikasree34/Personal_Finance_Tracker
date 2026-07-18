package service;

import dto.LoginRequest;
import dto.RegisterRequest;
import entity.User;

public interface UserService {

    String register(RegisterRequest request);

    String login(LoginRequest request);

    User getUserByEmail(String email);
}