import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface SolutionCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ServiceProps {
  title: string;
  items: string[];
  icon: LucideIcon;
}

export interface AcademyItemProps {
  title: string;
  description: string;
  type: 'In-Company' | 'Contínua';
}

export interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right';
}