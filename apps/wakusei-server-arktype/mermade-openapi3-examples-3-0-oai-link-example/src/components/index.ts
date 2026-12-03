import { type } from 'arktype'

export const UserSchema = type({ 'username?': 'string', 'uuid?': 'string' })

export type UserSchema = typeof UserSchema.infer

export const RepositorySchema = type({ 'slug?': 'string', 'owner?': UserSchema })

export type RepositorySchema = typeof RepositorySchema.infer

export const PullrequestSchema = type({
  'id?': 'number.integer',
  'title?': 'string',
  'repository?': RepositorySchema,
  'author?': UserSchema,
})

export type PullrequestSchema = typeof PullrequestSchema.infer
