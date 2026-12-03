import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeReportDefinitionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsRouter = t.router({
  postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeReportDefinitionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
