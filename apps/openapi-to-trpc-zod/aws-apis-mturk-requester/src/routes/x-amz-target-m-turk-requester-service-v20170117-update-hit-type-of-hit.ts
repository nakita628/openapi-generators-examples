import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateHITTypeOfHITRequestSchema, UpdateHITTypeOfHITResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHIT: t.procedure
    .input(UpdateHITTypeOfHITRequestSchema)
    .output(UpdateHITTypeOfHITResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
