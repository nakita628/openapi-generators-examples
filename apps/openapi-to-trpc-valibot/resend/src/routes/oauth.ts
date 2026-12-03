import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListOAuthGrantsResponseSchema, RevokeOAuthGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthGrants: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
    )
    .output(ListOAuthGrantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauthGrantsOauthGrantId: t.procedure
    .input(v.object({ oauth_grant_id: v.string() }))
    .output(RevokeOAuthGrantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
