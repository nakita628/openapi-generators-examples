import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutReportDefinitionRequestSchema, PutReportDefinitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionRouter = t.router({
  postXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(PutReportDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(PutReportDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
