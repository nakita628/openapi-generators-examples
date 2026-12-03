import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PullrequestSchema, RepositorySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const _20Router = t.router({
  get20UsersUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(v.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsernameSlug: t.procedure
    .input(v.object({ username: v.string(), slug: v.string() }))
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsernameSlugPullrequests: t.procedure
    .input(
      v.object({
        username: v.string(),
        slug: v.string(),
        state: v.optional(v.picklist(['open', 'merged', 'declined'])),
      }),
    )
    .output(v.array(PullrequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsernameSlugPullrequestsPid: t.procedure
    .input(v.object({ username: v.string(), slug: v.string(), pid: v.string() }))
    .output(PullrequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20RepositoriesUsernameSlugPullrequestsPidMerge: t.procedure
    .input(v.object({ username: v.string(), slug: v.string(), pid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
