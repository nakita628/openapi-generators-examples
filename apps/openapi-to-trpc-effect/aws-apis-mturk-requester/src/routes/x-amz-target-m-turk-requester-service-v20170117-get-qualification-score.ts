import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetQualificationScoreRequestSchema,
  GetQualificationScoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117GetQualificationScore: t.procedure
    .input(Schema.toStandardSchemaV1(GetQualificationScoreRequestSchema))
    .output(Schema.toStandardSchemaV1(GetQualificationScoreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
