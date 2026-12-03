import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateConferenceProviderRequestSchema,
  UpdateConferenceProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateConferenceProviderRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateConferenceProvider: t.procedure
    .input(UpdateConferenceProviderRequestSchema)
    .output(UpdateConferenceProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
