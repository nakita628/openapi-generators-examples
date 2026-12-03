import { initTRPC, TRPCError } from '@trpc/server'
import { CreateHITTypeRequestSchema, CreateHITTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117CreateHITTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117CreateHITType: t.procedure
    .input(CreateHITTypeRequestSchema)
    .output(CreateHITTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
