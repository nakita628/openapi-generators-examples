import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFlowTemplateRequestSchema, DeleteFlowTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFlowTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFlowTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
