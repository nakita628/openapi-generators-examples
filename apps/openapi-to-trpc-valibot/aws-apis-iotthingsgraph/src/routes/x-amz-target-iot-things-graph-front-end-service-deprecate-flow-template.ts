import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeprecateFlowTemplateRequestSchema,
  DeprecateFlowTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplate: t.procedure
    .input(DeprecateFlowTemplateRequestSchema)
    .output(DeprecateFlowTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
