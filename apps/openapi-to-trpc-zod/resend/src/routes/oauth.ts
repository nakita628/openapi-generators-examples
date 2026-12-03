import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListOAuthGrantsResponseSchema, RevokeOAuthGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthGrants: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListOAuthGrantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauthGrantsOauthGrantId: t.procedure
    .input(z.object({ oauth_grant_id: z.string() }))
    .output(RevokeOAuthGrantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
