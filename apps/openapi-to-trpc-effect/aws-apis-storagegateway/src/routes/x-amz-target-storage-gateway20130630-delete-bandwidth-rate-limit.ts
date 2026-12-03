import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteBandwidthRateLimitInputSchema,
  DeleteBandwidthRateLimitOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteBandwidthRateLimitRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteBandwidthRateLimit: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBandwidthRateLimitInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteBandwidthRateLimitOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
