import { type } from 'arktype'

export const BookSchema = type({ 'id?': 'string', 'name?': 'string', 'year?': 'string' })

export type BookSchema = typeof BookSchema.infer

export const SentenceSchema = type({ 'book?': BookSchema, 'id?': 'string', 'sentence?': 'string' })

export type SentenceSchema = typeof SentenceSchema.infer
