import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetConferencePreferenceRequestSchema,
  GetConferencePreferenceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetConferencePreferenceRouter = t.router({
  postXAmzTargetAlexaForBusinessGetConferencePreference: t.procedure
    .input(Schema.toStandardSchemaV1(GetConferencePreferenceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetConferencePreferenceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
