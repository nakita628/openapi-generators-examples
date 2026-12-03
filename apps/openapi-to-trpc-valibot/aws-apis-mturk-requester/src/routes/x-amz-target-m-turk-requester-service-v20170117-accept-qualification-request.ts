import { initTRPC, TRPCError } from '@trpc/server'
import {
  AcceptQualificationRequestRequestSchema,
  AcceptQualificationRequestResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequest: t.procedure
    .input(AcceptQualificationRequestRequestSchema)
    .output(AcceptQualificationRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
