import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeCustomerMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeCustomerMetadataRouter = t.router({
  postXAmzTargetOvertureServiceDescribeCustomerMetadata: t.procedure
    .output(DescribeCustomerMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
