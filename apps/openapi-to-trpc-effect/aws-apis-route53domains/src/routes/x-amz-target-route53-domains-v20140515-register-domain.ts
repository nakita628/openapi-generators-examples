import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterDomainRequestSchema, RegisterDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515RegisterDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515RegisterDomain: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
