import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeServicesRequestSchema, DescribeServicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeServicesRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeServices: t.procedure
    .input(DescribeServicesRequestSchema)
    .output(DescribeServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
