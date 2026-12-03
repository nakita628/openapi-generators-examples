import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateExpirationForHITRequestSchema,
  UpdateExpirationForHITResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHIT: t.procedure
    .input(UpdateExpirationForHITRequestSchema)
    .output(UpdateExpirationForHITResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
