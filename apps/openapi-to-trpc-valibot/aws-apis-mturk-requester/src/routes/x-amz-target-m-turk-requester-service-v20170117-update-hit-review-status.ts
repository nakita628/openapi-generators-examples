import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateHITReviewStatusRequestSchema,
  UpdateHITReviewStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatus: t.procedure
    .input(UpdateHITReviewStatusRequestSchema)
    .output(UpdateHITReviewStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
