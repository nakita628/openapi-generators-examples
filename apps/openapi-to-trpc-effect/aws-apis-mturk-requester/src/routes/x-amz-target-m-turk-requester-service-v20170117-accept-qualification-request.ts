import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcceptQualificationRequestRequestSchema,
  AcceptQualificationRequestResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequest: t.procedure
    .input(Schema.toStandardSchemaV1(AcceptQualificationRequestRequestSchema))
    .output(Schema.toStandardSchemaV1(AcceptQualificationRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
