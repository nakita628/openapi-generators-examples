import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeReportDefinitionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsRouter = t.router({
  postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitions: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(DescribeReportDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
