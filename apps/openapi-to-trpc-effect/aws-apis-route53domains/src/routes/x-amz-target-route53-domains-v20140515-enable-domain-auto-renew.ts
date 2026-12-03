import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EnableDomainAutoRenewRequestSchema,
  EnableDomainAutoRenewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenew: t.procedure
    .input(Schema.toStandardSchemaV1(EnableDomainAutoRenewRequestSchema))
    .output(Schema.toStandardSchemaV1(EnableDomainAutoRenewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
