import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TransferDomainToAnotherAwsAccountRequestSchema,
  TransferDomainToAnotherAwsAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccount: t.procedure
    .input(Schema.toStandardSchemaV1(TransferDomainToAnotherAwsAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferDomainToAnotherAwsAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
