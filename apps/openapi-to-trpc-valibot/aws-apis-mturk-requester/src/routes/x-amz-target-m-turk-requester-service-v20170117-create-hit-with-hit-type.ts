import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateHITWithHITTypeRequestSchema,
  CreateHITWithHITTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITType: t.procedure
    .input(CreateHITWithHITTypeRequestSchema)
    .output(CreateHITWithHITTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
