import { initTRPC, TRPCError } from '@trpc/server'
import {
  RejectQualificationRequestRequestSchema,
  RejectQualificationRequestResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequest: t.procedure
    .input(RejectQualificationRequestRequestSchema)
    .output(RejectQualificationRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
