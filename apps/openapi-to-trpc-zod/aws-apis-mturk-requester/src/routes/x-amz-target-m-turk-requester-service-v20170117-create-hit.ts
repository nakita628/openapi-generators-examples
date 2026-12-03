import { initTRPC, TRPCError } from '@trpc/server'
import { CreateHITRequestSchema, CreateHITResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117CreateHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117CreateHIT: t.procedure
    .input(CreateHITRequestSchema)
    .output(CreateHITResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
