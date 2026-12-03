import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutConferencePreferenceRequestSchema,
  PutConferencePreferenceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessPutConferencePreferenceRouter = t.router({
  postXAmzTargetAlexaForBusinessPutConferencePreference: t.procedure
    .input(Schema.toStandardSchemaV1(PutConferencePreferenceRequestSchema))
    .output(Schema.toStandardSchemaV1(PutConferencePreferenceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
