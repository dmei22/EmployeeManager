package nl.miwnn.ch16.dennis.empoyeemanagerdemo.exceptions;


public class UserNotFoundException extends RuntimeException{
    public UserNotFoundException(String message) {
        super(message);
    }
}
