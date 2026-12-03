import { type } from 'arktype'

export const CodeSchema = type('string').describe(
  'The standardized product code in UPC/EAN format.',
)

export type CodeSchema = typeof CodeSchema.infer

export const ErrorSchema = type({
  'code?': type('string').describe('The provided code.'),
  'codeType?': type('unknown').describe('The type of code provided.'),
  error: type('string').describe('A human readable error message.'),
})

export type ErrorSchema = typeof ErrorSchema.infer
