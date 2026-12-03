import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PullrequestSchema, RepositorySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const _20Router = t.router({
  get20UsersUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsernameSlug: t.procedure
    .input(z.object({ username: z.string(), slug: z.string() }))
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsernameSlugPullrequests: t.procedure
    .input(
      z.object({
        username: z.string(),
        slug: z.string(),
        state: z.enum(['open', 'merged', 'declined']).exactOptional(),
      }),
    )
    .output(z.array(PullrequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20RepositoriesUsernameSlugPullrequestsPid: t.procedure
    .input(z.object({ username: z.string(), slug: z.string(), pid: z.string() }))
    .output(PullrequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20RepositoriesUsernameSlugPullrequestsPidMerge: t.procedure
    .input(z.object({ username: z.string(), slug: z.string(), pid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
