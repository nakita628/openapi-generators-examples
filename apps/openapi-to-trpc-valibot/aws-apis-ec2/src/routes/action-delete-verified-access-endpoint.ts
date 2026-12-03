import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteVerifiedAccessEndpointRouter = t.router({
  getActionDeleteVerifiedAccessEndpoint: t.procedure
    .input(
      v.object({
        VerifiedAccessEndpointId: v.string(),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteVerifiedAccessEndpoint'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedAccessEndpoint: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteVerifiedAccessEndpoint'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
