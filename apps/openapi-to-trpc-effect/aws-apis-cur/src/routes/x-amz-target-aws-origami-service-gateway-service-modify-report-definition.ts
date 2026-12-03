import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifyReportDefinitionRequestSchema,
  ModifyReportDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionRouter = t.router({
  postXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyReportDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyReportDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
