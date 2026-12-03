import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeReportDefinitionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsRouter = t.router({
  postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitions: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(DescribeReportDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
