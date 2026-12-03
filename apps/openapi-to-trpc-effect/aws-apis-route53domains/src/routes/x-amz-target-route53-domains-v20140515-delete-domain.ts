import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDomainRequestSchema, DeleteDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515DeleteDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515DeleteDomain: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
