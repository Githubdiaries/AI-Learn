'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
export default function LegacyClassRoute(){const r=useRouter();useEffect(()=>{r.replace('/classes');},[r]);return null;}
