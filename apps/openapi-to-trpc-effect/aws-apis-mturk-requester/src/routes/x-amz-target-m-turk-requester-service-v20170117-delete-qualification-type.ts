import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteQualificationTypeRequestSchema,
  DeleteQualificationTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationType: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteQualificationTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteQualificationTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
