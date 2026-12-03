import { initTRPC, TRPCError } from '@trpc/server'
import { CheckCapacityRequestSchema, CheckCapacityResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729CheckCapacityRouter = t.router({
  postXAmzTargetAWSWAF20190729CheckCapacity: t.procedure
    .input(CheckCapacityRequestSchema)
    .output(CheckCapacityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
