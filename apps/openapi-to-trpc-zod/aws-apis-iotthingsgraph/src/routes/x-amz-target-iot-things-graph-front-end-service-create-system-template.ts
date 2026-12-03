import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateSystemTemplateRequestSchema,
  CreateSystemTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplate: t.procedure
    .input(CreateSystemTemplateRequestSchema)
    .output(CreateSystemTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
