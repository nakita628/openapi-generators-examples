import * as v from 'valibot'

export const UserResponseSchema = v.pipe(
  v.any(),
  v.metadata({ examples: [{ user: { email: 'test@example.com', name: 'Test user name' } }] }),
)

export type UserResponseSchema = v.InferOutput<typeof UserResponseSchema>
