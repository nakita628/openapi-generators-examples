import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateDelegationSignerToDomainRequestSchema,
  AssociateDelegationSignerToDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomain: t.procedure
    .input(AssociateDelegationSignerToDomainRequestSchema)
    .output(AssociateDelegationSignerToDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
