import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SpotInstanceRequestIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCancelSpotInstanceRequestsRouter = t.router({
  getActionCancelSpotInstanceRequests: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        SpotInstanceRequestId: v.array(v.intersect([SpotInstanceRequestIdSchema, v.any()])),
        Action: v.literal('CancelSpotInstanceRequests'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelSpotInstanceRequests: t.procedure
    .input(
      v.object({
        Action: v.literal('CancelSpotInstanceRequests'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
