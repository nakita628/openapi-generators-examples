import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure
    .output(
      z.object({
        avatar_url: z
          .url()
          .meta({ description: 'The avatar URL for the account.' })
          .exactOptional(),
        github_url: z.url().meta({ description: 'The GitHub URL of the account.' }).exactOptional(),
        name: z.string().meta({ description: 'The name of the account.' }).exactOptional(),
        type: z
          .enum(['organization', 'user'])
          .meta({ description: 'The account type. Can be a user or an organization.' }),
        username: z.string().meta({ description: 'The username of the account.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
