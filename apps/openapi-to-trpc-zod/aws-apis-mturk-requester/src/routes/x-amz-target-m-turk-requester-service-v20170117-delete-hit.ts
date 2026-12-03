import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteHITRequestSchema, DeleteHITResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117DeleteHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117DeleteHIT: t.procedure
    .input(DeleteHITRequestSchema)
    .output(DeleteHITResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
