import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteReportDefinitionRequestSchema,
  DeleteReportDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionRouter = t.router({
  postXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinition: t.procedure
    .input(DeleteReportDefinitionRequestSchema)
    .output(DeleteReportDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
