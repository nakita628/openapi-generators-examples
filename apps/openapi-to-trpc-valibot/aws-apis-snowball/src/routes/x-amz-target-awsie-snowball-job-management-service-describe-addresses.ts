import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeAddressesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddresses: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(DescribeAddressesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
