
/**
 * DB Service - Interface Layer
 * This file serves as a bridge between the frontend and any database system.
 * Replace the localStorage calls with API fetches to your real backend (PostgreSQL/MongoDB/MySQL).
 */

import { User, Course, Enrollment } from '../types';

export const db = {
  // Authentication Logic
  async login(email: string): Promise<User | null> {
    const usersJson = localStorage.getItem('lms_users');
    const users: User[] = usersJson ? JSON.parse(usersJson) : [];
    return users.find(u => u.email === email) || null;
  },

  async signup(user: Omit<User, 'id'>): Promise<User> {
    const newUser: User = { ...user, id: Math.random().toString(36).substr(2, 9) };
    const usersJson = localStorage.getItem('lms_users');
    const users: User[] = usersJson ? JSON.parse(usersJson) : [];
    users.push(newUser);
    localStorage.setItem('lms_users', JSON.stringify(users));
    return newUser;
  },

  // Enrollments
  async enroll(userId: string, courseId: string): Promise<Enrollment> {
    const newEnrollment: Enrollment = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      courseId,
      progress: 0,
      enrolledAt: new Date().toISOString()
    };
    const enrollmentsJson = localStorage.getItem('lms_enrollments');
    const enrollments: Enrollment[] = enrollmentsJson ? JSON.parse(enrollmentsJson) : [];
    enrollments.push(newEnrollment);
    localStorage.setItem('lms_enrollments', JSON.stringify(enrollments));
    return newEnrollment;
  },

  async getStudentEnrollments(userId: string): Promise<Enrollment[]> {
    const enrollmentsJson = localStorage.getItem('lms_enrollments');
    const enrollments: Enrollment[] = enrollmentsJson ? JSON.parse(enrollmentsJson) : [];
    return enrollments.filter(e => e.userId === userId);
  }
};
