import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateFlowTemplateRequestSchema, UpdateFlowTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFlowTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFlowTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
