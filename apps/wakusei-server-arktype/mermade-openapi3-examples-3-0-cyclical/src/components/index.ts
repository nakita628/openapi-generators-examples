import { type } from 'arktype'

export const TopSchema = type({ 'cat?': type({ 'subcategories?': 'unknown[]' }) })

export type TopSchema = typeof TopSchema.infer
