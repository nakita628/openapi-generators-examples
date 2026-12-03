import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelDomainTransferToAnotherAwsAccountRequestSchema,
  CancelDomainTransferToAnotherAwsAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountRouter =
  t.router({
    postXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccount: t.procedure
      .input(Schema.toStandardSchemaV1(CancelDomainTransferToAnotherAwsAccountRequestSchema))
      .output(Schema.toStandardSchemaV1(CancelDomainTransferToAnotherAwsAccountResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
