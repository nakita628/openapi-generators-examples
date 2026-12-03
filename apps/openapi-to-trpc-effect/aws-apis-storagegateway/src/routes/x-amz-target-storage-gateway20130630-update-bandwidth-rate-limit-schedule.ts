import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateBandwidthRateLimitScheduleInputSchema,
  UpdateBandwidthRateLimitScheduleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateBandwidthRateLimitScheduleInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateBandwidthRateLimitScheduleOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
