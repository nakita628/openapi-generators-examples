import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateBandwidthRateLimitScheduleInputSchema,
  UpdateBandwidthRateLimitScheduleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitSchedule: t.procedure
    .input(UpdateBandwidthRateLimitScheduleInputSchema)
    .output(UpdateBandwidthRateLimitScheduleOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
