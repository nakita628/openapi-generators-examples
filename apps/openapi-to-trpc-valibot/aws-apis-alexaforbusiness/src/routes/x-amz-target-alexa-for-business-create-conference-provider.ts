import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateConferenceProviderRequestSchema,
  CreateConferenceProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateConferenceProviderRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateConferenceProvider: t.procedure
    .input(CreateConferenceProviderRequestSchema)
    .output(CreateConferenceProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
