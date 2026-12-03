import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetConferenceProviderRequestSchema,
  GetConferenceProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetConferenceProviderRouter = t.router({
  postXAmzTargetAlexaForBusinessGetConferenceProvider: t.procedure
    .input(GetConferenceProviderRequestSchema)
    .output(GetConferenceProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
