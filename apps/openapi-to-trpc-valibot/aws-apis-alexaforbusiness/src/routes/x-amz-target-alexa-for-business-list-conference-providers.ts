import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListConferenceProvidersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListConferenceProvidersRouter = t.router({
  postXAmzTargetAlexaForBusinessListConferenceProviders: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListConferenceProvidersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
