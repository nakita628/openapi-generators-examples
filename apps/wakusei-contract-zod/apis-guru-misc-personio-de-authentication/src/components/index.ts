import * as z from 'zod'

export const ResponseSchema = z.object({ data: z.object({}), success: z.boolean() })

export type ResponseSchema = z.infer<typeof ResponseSchema>

export const AuthenticationTokenResponseSchema = z.intersection(
  ResponseSchema,
  z.object({ data: z.object({ token: z.string() }).exactOptional() }),
)

export type AuthenticationTokenResponseSchema = z.infer<typeof AuthenticationTokenResponseSchema>
