import * as z from 'zod'

export const UserResponseSchema = z
  .any()
  .meta({ examples: [{ user: { email: 'test@example.com', name: 'Test user name' } }] })

export type UserResponseSchema = z.infer<typeof UserResponseSchema>
