import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetFlowTemplateRequestSchema, GetFlowTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(GetFlowTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(GetFlowTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
