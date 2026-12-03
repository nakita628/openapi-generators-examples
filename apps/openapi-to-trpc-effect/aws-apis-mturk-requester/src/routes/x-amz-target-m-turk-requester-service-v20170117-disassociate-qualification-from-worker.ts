import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateQualificationFromWorkerRequestSchema,
  DisassociateQualificationFromWorkerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerRouter =
  t.router({
    postXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorker: t.procedure
      .input(Schema.toStandardSchemaV1(DisassociateQualificationFromWorkerRequestSchema))
      .output(Schema.toStandardSchemaV1(DisassociateQualificationFromWorkerResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
