import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PushDomainRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515PushDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515PushDomain: t.procedure
    .input(Schema.toStandardSchemaV1(PushDomainRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
