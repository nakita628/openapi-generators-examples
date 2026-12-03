import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDRTAccessRequestSchema, DescribeDRTAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeDRTAccessRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeDRTAccess: t.procedure
    .input(DescribeDRTAccessRequestSchema)
    .output(DescribeDRTAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
