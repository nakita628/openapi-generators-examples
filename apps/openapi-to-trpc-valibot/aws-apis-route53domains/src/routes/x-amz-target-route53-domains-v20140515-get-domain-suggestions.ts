import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDomainSuggestionsRequestSchema,
  GetDomainSuggestionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515GetDomainSuggestionsRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515GetDomainSuggestions: t.procedure
    .input(GetDomainSuggestionsRequestSchema)
    .output(GetDomainSuggestionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
