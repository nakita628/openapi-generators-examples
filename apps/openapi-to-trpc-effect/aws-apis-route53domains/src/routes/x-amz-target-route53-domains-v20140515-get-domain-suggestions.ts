import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDomainSuggestionsRequestSchema,
  GetDomainSuggestionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515GetDomainSuggestionsRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515GetDomainSuggestions: t.procedure
    .input(Schema.toStandardSchemaV1(GetDomainSuggestionsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDomainSuggestionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
