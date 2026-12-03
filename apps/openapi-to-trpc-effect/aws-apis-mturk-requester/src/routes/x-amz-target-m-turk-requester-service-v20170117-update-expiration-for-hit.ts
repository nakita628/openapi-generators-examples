import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateExpirationForHITRequestSchema,
  UpdateExpirationForHITResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHIT: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateExpirationForHITRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateExpirationForHITResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
