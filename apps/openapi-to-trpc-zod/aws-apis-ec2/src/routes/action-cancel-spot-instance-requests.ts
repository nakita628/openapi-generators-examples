import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SpotInstanceRequestIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCancelSpotInstanceRequestsRouter = t.router({
  getActionCancelSpotInstanceRequests: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        SpotInstanceRequestId: z.array(z.intersection(SpotInstanceRequestIdSchema, z.any())),
        Action: z.literal('CancelSpotInstanceRequests'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelSpotInstanceRequests: t.procedure
    .input(
      z.object({
        Action: z.literal('CancelSpotInstanceRequests'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
