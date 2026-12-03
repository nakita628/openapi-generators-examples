import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeBandwidthRateLimitScheduleInputSchema,
  DescribeBandwidthRateLimitScheduleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeBandwidthRateLimitScheduleInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeBandwidthRateLimitScheduleOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
