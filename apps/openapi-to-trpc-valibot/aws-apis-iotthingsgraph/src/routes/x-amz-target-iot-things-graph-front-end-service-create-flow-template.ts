import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFlowTemplateRequestSchema, CreateFlowTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplate: t.procedure
    .input(CreateFlowTemplateRequestSchema)
    .output(CreateFlowTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
