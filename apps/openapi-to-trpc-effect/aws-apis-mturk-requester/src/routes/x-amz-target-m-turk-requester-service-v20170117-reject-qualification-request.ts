import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RejectQualificationRequestRequestSchema,
  RejectQualificationRequestResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequest: t.procedure
    .input(Schema.toStandardSchemaV1(RejectQualificationRequestRequestSchema))
    .output(Schema.toStandardSchemaV1(RejectQualificationRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
