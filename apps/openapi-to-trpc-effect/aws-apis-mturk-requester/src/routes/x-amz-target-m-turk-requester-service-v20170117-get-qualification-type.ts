import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetQualificationTypeRequestSchema,
  GetQualificationTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117GetQualificationType: t.procedure
    .input(Schema.toStandardSchemaV1(GetQualificationTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(GetQualificationTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
