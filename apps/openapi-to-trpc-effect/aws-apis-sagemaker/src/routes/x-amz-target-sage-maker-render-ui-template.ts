import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RenderUiTemplateRequestSchema, RenderUiTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerRenderUiTemplateRouter = t.router({
  postXAmzTargetSageMakerRenderUiTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(RenderUiTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(RenderUiTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
