import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateDelegationSignerToDomainRequestSchema,
  AssociateDelegationSignerToDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomain: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateDelegationSignerToDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateDelegationSignerToDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
