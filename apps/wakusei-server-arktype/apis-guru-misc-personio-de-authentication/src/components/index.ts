import { type } from 'arktype'

export const ResponseSchema = type({ data: type({}), success: 'boolean' })

export type ResponseSchema = typeof ResponseSchema.infer

export const AuthenticationTokenResponseSchema = type(ResponseSchema).and(
  type({ 'data?': type({ token: 'string' }) }),
)

export type AuthenticationTokenResponseSchema = typeof AuthenticationTokenResponseSchema.infer
