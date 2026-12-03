import { initTRPC, TRPCError } from '@trpc/server'
import { RenderUiTemplateRequestSchema, RenderUiTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerRenderUiTemplateRouter = t.router({
  postXAmzTargetSageMakerRenderUiTemplate: t.procedure
    .input(RenderUiTemplateRequestSchema)
    .output(RenderUiTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
