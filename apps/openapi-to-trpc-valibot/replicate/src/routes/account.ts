import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure
    .output(
      v.object({
        avatar_url: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.description('The avatar URL for the account.')),
        ),
        github_url: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.description('The GitHub URL of the account.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the account.'))),
        type: v.pipe(
          v.picklist(['organization', 'user']),
          v.description('The account type. Can be a user or an organization.'),
        ),
        username: v.pipe(v.string(), v.description('The username of the account.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
