import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteReportDefinitionRequestSchema,
  DeleteReportDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionRouter = t.router({
  postXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteReportDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteReportDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
