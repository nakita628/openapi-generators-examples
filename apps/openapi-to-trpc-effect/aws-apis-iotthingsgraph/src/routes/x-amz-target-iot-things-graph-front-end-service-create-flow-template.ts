import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFlowTemplateRequestSchema, CreateFlowTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFlowTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFlowTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
