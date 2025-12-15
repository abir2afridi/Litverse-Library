import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface NavItem {
  id: string;
  icon: LucideIcon;
  label: string;
  type: 'main' | 'footer';
}

export interface FeatureSlide {
  id: number;
  title: string;
  description: string;
  imageAlt: string;
}

export interface SocialProvider {
  id: string;
  name: string;
  icon: React.ReactNode;
}