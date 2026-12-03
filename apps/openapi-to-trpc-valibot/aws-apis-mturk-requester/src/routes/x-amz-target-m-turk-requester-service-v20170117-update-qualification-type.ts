import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateQualificationTypeRequestSchema,
  UpdateQualificationTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationType: t.procedure
    .input(UpdateQualificationTypeRequestSchema)
    .output(UpdateQualificationTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
