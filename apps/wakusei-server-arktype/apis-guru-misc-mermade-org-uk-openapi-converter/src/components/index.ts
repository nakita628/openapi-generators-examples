import { type } from 'arktype'

export const ValidationResultSchema = type({ openapi: 'string' })

export type ValidationResultSchema = typeof ValidationResultSchema.infer
