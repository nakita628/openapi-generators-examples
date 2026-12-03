import { initTRPC, TRPCError } from '@trpc/server'
import { DetectPHIRequestSchema, DetectPHIResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DetectPHIRouter = t.router({
  postXAmzTargetComprehendMedical20181030DetectPHI: t.procedure
    .input(DetectPHIRequestSchema)
    .output(DetectPHIResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
