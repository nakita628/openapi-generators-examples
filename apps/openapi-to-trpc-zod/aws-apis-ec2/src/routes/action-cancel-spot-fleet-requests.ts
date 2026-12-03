import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SpotFleetRequestIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCancelSpotFleetRequestsRouter = t.router({
  getActionCancelSpotFleetRequests: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        SpotFleetRequestId: z.array(z.intersection(SpotFleetRequestIdSchema, z.any())),
        TerminateInstances: z.boolean(),
        Action: z.literal('CancelSpotFleetRequests'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelSpotFleetRequests: t.procedure
    .input(
      z.object({ Action: z.literal('CancelSpotFleetRequests'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
