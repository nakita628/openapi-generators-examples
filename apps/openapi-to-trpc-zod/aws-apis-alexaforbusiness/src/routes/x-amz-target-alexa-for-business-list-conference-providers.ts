import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListConferenceProvidersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListConferenceProvidersRouter = t.router({
  postXAmzTargetAlexaForBusinessListConferenceProviders: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListConferenceProvidersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
