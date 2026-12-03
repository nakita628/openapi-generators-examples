import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SpotFleetRequestIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCancelSpotFleetRequestsRouter = t.router({
  getActionCancelSpotFleetRequests: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        SpotFleetRequestId: v.array(v.intersect([SpotFleetRequestIdSchema, v.any()])),
        TerminateInstances: v.boolean(),
        Action: v.literal('CancelSpotFleetRequests'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelSpotFleetRequests: t.procedure
    .input(
      v.object({ Action: v.literal('CancelSpotFleetRequests'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
