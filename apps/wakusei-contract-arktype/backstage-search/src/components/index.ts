import { type } from 'arktype'

export const ErrorSchema = type({
  error: type({ name: 'string', message: 'string' }),
  request: type({ method: 'string', url: 'string' }),
  response: type({ statusCode: 'number' }),
})

export type ErrorSchema = typeof ErrorSchema.infer

export const JsonObjectSchema = type({}).narrow((data) =>
  Object.values(data).every((value) => type('unknown').allows(value)),
)

export type JsonObjectSchema = typeof JsonObjectSchema.infer
