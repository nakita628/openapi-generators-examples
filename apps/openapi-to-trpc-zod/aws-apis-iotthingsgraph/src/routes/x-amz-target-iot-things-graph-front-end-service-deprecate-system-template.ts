import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeprecateSystemTemplateRequestSchema,
  DeprecateSystemTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplate: t.procedure
    .input(DeprecateSystemTemplateRequestSchema)
    .output(DeprecateSystemTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
