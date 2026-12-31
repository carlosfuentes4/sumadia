import type { Lang } from '@/config/site';
import type { Copy } from './types';
import { en } from './en';
import { es } from './es';

export const copy: Record<Lang, Copy> = { en, es };
