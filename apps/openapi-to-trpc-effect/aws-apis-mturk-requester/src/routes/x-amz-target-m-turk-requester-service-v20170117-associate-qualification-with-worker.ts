import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateQualificationWithWorkerRequestSchema,
  AssociateQualificationWithWorkerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerRouter =
  t.router({
    postXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorker: t.procedure
      .input(Schema.toStandardSchemaV1(AssociateQualificationWithWorkerRequestSchema))
      .output(Schema.toStandardSchemaV1(AssociateQualificationWithWorkerResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
