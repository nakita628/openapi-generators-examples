import { initTRPC, TRPCError } from '@trpc/server'
import { GetSystemTemplateRequestSchema, GetSystemTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplate: t.procedure
    .input(GetSystemTemplateRequestSchema)
    .output(GetSystemTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
