import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransferDomainRequestSchema, TransferDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515TransferDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515TransferDomain: t.procedure
    .input(Schema.toStandardSchemaV1(TransferDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
