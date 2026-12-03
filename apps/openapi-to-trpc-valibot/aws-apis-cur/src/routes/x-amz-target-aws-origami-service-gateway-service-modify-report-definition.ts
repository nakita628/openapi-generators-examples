import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifyReportDefinitionRequestSchema,
  ModifyReportDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionRouter = t.router({
  postXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinition: t.procedure
    .input(ModifyReportDefinitionRequestSchema)
    .output(ModifyReportDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
