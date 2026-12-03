import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteQualificationTypeRequestSchema,
  DeleteQualificationTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationType: t.procedure
    .input(DeleteQualificationTypeRequestSchema)
    .output(DeleteQualificationTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
