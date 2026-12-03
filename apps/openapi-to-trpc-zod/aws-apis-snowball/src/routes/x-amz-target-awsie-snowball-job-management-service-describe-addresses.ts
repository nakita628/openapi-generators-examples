import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeAddressesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddresses: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(DescribeAddressesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
