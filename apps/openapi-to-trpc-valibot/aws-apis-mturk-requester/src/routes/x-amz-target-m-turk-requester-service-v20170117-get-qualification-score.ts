import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetQualificationScoreRequestSchema,
  GetQualificationScoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117GetQualificationScore: t.procedure
    .input(GetQualificationScoreRequestSchema)
    .output(GetQualificationScoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
