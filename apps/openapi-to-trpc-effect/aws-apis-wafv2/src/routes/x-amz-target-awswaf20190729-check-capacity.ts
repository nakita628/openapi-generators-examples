import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CheckCapacityRequestSchema, CheckCapacityResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729CheckCapacityRouter = t.router({
  postXAmzTargetAWSWAF20190729CheckCapacity: t.procedure
    .input(Schema.toStandardSchemaV1(CheckCapacityRequestSchema))
    .output(Schema.toStandardSchemaV1(CheckCapacityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
