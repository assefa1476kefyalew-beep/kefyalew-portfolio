import React from 'react';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'Full-Stack' | 'AI & ML' | 'Systems' | 'Web Apps' | 'Algorithms';
  tags: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  highlights: string[];
  architecture?: string[];
  demoType?: 'sorting' | 'analytics' | 'code-scanner' | 'graph';
}

export interface SkillCategory {
  name: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // percentage 0-100
    icon?: string;
    experience: string;
    featured?: boolean;
  }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  gpa?: string;
  coursework: string[];
  achievements: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Internship' | 'Full-Time' | 'Research' | 'Teaching';
  description: string[];
  technologies: string[];
}

export interface Achievement {
  title: string;
  issuer: string;
  date: string;
  description: string;
  badge?: string;
}

export interface CommandOutput {
  command: string;
  output: string | React.ReactNode;
  timestamp: string;
  isError?: boolean;
}
