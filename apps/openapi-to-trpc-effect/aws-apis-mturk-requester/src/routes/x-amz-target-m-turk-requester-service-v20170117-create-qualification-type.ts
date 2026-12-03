import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateQualificationTypeRequestSchema,
  CreateQualificationTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117CreateQualificationType: t.procedure
    .input(Schema.toStandardSchemaV1(CreateQualificationTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateQualificationTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
