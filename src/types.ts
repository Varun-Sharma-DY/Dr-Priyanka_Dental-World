/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  category: 'general' | 'advanced' | 'family';
  iconName: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  stars: number;
  text: string;
  author: string;
  role: string;
  relation: string; // e.g. "Implants and RCT", "Family Care"
}

export interface AppointmentPayload {
  name: string;
  phone: string;
  date: string;
  time: string;
  treatment: string;
  message?: string;
}
