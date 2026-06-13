Namlo Ride Simulator
Overview

Namlo Ride Simulator is a web-based real-time ride-sharing simulation platform built using React, Firebase Realtime Database, React Router, and React Leaflet.

The application simulates both Rider and Driver workflows inside a single frontend application without using a custom backend server.

Features
Login screen with hardcoded credentials
Rider interface
Driver interface
Role selection page
Real-time ride synchronization using Firebase Realtime Database
Interactive map using React Leaflet
Ride status lifecycle management
REQUESTING
ACTIVE
REJECTED
COMPLETED
Ride history persistence through MockAPI REST endpoints
History page for viewing completed ride records
Test Credentials

Username:

intern@namlotech.com

Password:

namlo2026

Technologies Used
React
Vite
Firebase Realtime Database
React Router DOM
React Leaflet
Axios
MockAPI
Hybrid Architecture

The application uses a hybrid data architecture:

Real-Time Layer

Firebase Realtime Database is used for:

Ride requests
Ride status updates
Live synchronization between Rider and Driver interfaces
Persistent Layer

MockAPI REST endpoints are used for:

Ride history storage
Completed ride records
Rejected ride records
Historical ride retrieval

This separation allows transient live data to remain in Firebase while permanent records are stored using standard HTTP requests.