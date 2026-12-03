import { initTRPC, TRPCError } from '@trpc/server'
import { GetFlowTemplateRequestSchema, GetFlowTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplate: t.procedure
    .input(GetFlowTemplateRequestSchema)
    .output(GetFlowTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
