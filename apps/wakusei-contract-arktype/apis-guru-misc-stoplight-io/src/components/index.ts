import { type } from 'arktype'

export const SharedUserSchema = type({ '?': 'string', 'username?': 'string' })

export type SharedUserSchema = typeof SharedUserSchema.infer

export const StandarderrorSchema = type('unknown')

export type StandarderrorSchema = typeof StandarderrorSchema.infer
