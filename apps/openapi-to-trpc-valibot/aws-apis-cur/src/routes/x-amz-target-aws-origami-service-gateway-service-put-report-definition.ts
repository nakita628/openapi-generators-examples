import { initTRPC, TRPCError } from '@trpc/server'
import { PutReportDefinitionRequestSchema, PutReportDefinitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionRouter = t.router({
  postXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinition: t.procedure
    .input(PutReportDefinitionRequestSchema)
    .output(PutReportDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
