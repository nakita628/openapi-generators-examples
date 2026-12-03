import { type } from 'arktype'

export const ResultSchema = type({ 'message?': 'string', 'permalink?': 'string' })

export type ResultSchema = typeof ResultSchema.infer

export const SearchRequestSchema = type({ query: type('string').describe('Search query') })

export type SearchRequestSchema = typeof SearchRequestSchema.infer
