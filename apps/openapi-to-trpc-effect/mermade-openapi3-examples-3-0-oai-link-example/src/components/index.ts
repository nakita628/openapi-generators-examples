import { Schema } from 'effect'

export const UserSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String),
})

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const RepositorySchema = Schema.Struct({
  slug: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(UserSchema),
})

export type RepositorySchema = Schema.Schema.Type<typeof RepositorySchema>

export const PullrequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.optionalKey(Schema.String),
  repository: Schema.optionalKey(RepositorySchema),
  author: Schema.optionalKey(UserSchema),
})

export type PullrequestSchema = Schema.Schema.Type<typeof PullrequestSchema>
