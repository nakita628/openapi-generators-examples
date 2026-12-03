import * as v from 'valibot'

export const UserSchema = v.partial(v.object({ username: v.string(), uuid: v.string() }))

export type UserSchema = v.InferOutput<typeof UserSchema>

export const RepositorySchema = v.partial(v.object({ slug: v.string(), owner: UserSchema }))

export type RepositorySchema = v.InferOutput<typeof RepositorySchema>

export const PullrequestSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    title: v.string(),
    repository: RepositorySchema,
    author: UserSchema,
  }),
)

export type PullrequestSchema = v.InferOutput<typeof PullrequestSchema>
