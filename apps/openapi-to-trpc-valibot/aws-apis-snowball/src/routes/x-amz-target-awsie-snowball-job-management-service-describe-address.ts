import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAddressRequestSchema, DescribeAddressResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceDescribeAddressRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddress: t.procedure
    .input(DescribeAddressRequestSchema)
    .output(DescribeAddressResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
