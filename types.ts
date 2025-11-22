import * as React from "react";
export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  isPremium?: boolean;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  company: string;
}
