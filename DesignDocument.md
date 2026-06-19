# Learning Management System Design Document

## 1. Project Title

Learning Management System (LMS)

## 2. Objective

The objective of this project is to develop a Learning Management System using the MERN Stack. The application helps manage users, courses, payments, and coupons through a centralized dashboard.

## 3. System Architecture

Frontend:

* React.js

Backend:

* Node.js
* Express.js

Database:

* MongoDB

## 4. Modules

### User Management Module

Purpose:
Manage LMS users.

Features:

* Create User
* View User

### Course Management Module

Purpose:
Manage available courses.

Features:

* Create Course
* View Course

### Coupon Management Module

Purpose:
Manage discount coupons.

Features:

* Create Coupon
* View Coupon

### Payment Management Module

Purpose:
Manage payment information.

Features:

* Create Payment
* View Payment

## 5. Database Design

### User

* name
* email
* password
* role

### Course

* title
* description
* price
* instructor

### Coupon

* code
* discount
* isActive

### Payment

* amount
* paymentMethod
* status
* userId

## 6. Folder Structure

backend

* config
* controllers
* models
* routes

frontend

* src
* components

## 7. Future Scope

* Authentication and Authorization
* Enrollment Management
* Online Payment Gateway
* Course Progress Tracking
* Reporting Dashboard

## 8. Conclusion

The LMS application demonstrates implementation of a MERN stack application with modular architecture and CRUD-based management systems.
