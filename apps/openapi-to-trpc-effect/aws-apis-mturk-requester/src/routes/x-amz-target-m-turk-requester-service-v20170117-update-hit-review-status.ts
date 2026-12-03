import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateHITReviewStatusRequestSchema,
  UpdateHITReviewStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatus: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateHITReviewStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateHITReviewStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
