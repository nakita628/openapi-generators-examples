import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetConferencePreferenceRequestSchema,
  GetConferencePreferenceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetConferencePreferenceRouter = t.router({
  postXAmzTargetAlexaForBusinessGetConferencePreference: t.procedure
    .input(GetConferencePreferenceRequestSchema)
    .output(GetConferencePreferenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
