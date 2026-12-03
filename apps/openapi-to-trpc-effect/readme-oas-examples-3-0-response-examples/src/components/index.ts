import { Schema } from 'effect'

export const UserResponseSchema = Schema.Unknown.annotate({
  jsonSchemaExamples: [{ user: { email: 'test@example.com', name: 'Test user name' } }],
})

export type UserResponseSchema = Schema.Schema.Type<typeof UserResponseSchema>
