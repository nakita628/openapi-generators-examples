import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisableDomainAutoRenewRequestSchema,
  DisableDomainAutoRenewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenew: t.procedure
    .input(Schema.toStandardSchemaV1(DisableDomainAutoRenewRequestSchema))
    .output(Schema.toStandardSchemaV1(DisableDomainAutoRenewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
