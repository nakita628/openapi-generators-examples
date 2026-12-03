import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateQualificationTypeRequestSchema,
  UpdateQualificationTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationType: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateQualificationTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateQualificationTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
