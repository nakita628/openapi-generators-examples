import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateFlowTemplateRequestSchema, UpdateFlowTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplate: t.procedure
    .input(UpdateFlowTemplateRequestSchema)
    .output(UpdateFlowTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
