import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutConferencePreferenceRequestSchema,
  PutConferencePreferenceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessPutConferencePreferenceRouter = t.router({
  postXAmzTargetAlexaForBusinessPutConferencePreference: t.procedure
    .input(PutConferencePreferenceRequestSchema)
    .output(PutConferencePreferenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
