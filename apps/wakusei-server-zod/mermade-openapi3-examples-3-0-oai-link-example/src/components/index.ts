import * as z from 'zod'

export const UserSchema = z.object({
  username: z.string().exactOptional(),
  uuid: z.string().exactOptional(),
})

export type UserSchema = z.infer<typeof UserSchema>

export const RepositorySchema = z.object({
  slug: z.string().exactOptional(),
  owner: UserSchema.exactOptional(),
})

export type RepositorySchema = z.infer<typeof RepositorySchema>

export const PullrequestSchema = z.object({
  id: z.int().exactOptional(),
  title: z.string().exactOptional(),
  repository: RepositorySchema.exactOptional(),
  author: UserSchema.exactOptional(),
})

export type PullrequestSchema = z.infer<typeof PullrequestSchema>
