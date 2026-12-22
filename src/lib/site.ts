import type { ImageMetadata } from 'astro';
import hdfcBank from '../assets/logos/hdfc-bank.png';
import hdfcErgo from '../assets/logos/hdfc-ergo.png';
import iciciBank from '../assets/logos/icici-bank.png';
import lic from '../assets/logos/lic.png';
import tataAig from '../assets/logos/tata-aig.png';

// Single source of truth for contact details and registrations.
// Fill in an empty value here and every page updates.

export const pending = 'To be added';

export const site = {
  name: 'SNKK Group of Companies',
  tagline: 'Grow with us',
  domain: 'snkkgroup.in',
  phone: '98735 95719',
  phoneHref: 'tel:+919873595719',
  whatsappHref: 'https://wa.me/919873595719',
  address: ['A-9, Gali No. 5, Rama Vihar,', 'near Urban Extension Road-II (UER-II),', 'New Delhi 110081'],
  // The pin the owner shared. src/assets/photos/map.png is centred on the same point.
  mapHref: 'https://www.google.com/maps/search/?api=1&query=28.7246214,77.0509578',
  email: '',
  hours: '',
  msme: 'UDYAM-DL-06-01746988',
  insuranceLicence: '',
  reraNumber: '',
};

export const nav = [
  { href: '/insurance/', label: 'Insurance' },
  { href: '/loans/', label: 'Loans' },
  { href: '/property/', label: 'Property' },
  { href: '/awards/', label: 'Awards' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

// "and others" stays: the list is not complete.
export interface Partner {
  name: string;
  logo?: ImageMetadata;
}
export const insurers: Partner[] = [
  { name: 'LIC', logo: lic },
  { name: 'HDFC ERGO', logo: hdfcErgo },
  { name: 'Tata AIG', logo: tataAig },
  { name: 'and others' },
];
export const lenders: Partner[] = [
  { name: 'HDFC Bank', logo: hdfcBank },
  { name: 'ICICI Bank', logo: iciciBank },
  { name: 'Govt. banks' },
  { name: 'NBFCs' },
];
