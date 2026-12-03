import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFlowTemplateRequestSchema, DeleteFlowTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplate: t.procedure
    .input(DeleteFlowTemplateRequestSchema)
    .output(DeleteFlowTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
