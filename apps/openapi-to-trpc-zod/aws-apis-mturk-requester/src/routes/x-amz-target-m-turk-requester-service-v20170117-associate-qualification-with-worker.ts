import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateQualificationWithWorkerRequestSchema,
  AssociateQualificationWithWorkerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerRouter =
  t.router({
    postXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorker: t.procedure
      .input(AssociateQualificationWithWorkerRequestSchema)
      .output(AssociateQualificationWithWorkerResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
