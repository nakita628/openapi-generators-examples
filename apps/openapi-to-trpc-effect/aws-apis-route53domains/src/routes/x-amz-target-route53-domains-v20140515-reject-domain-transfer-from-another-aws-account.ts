import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RejectDomainTransferFromAnotherAwsAccountRequestSchema,
  RejectDomainTransferFromAnotherAwsAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountRouter =
  t.router({
    postXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccount: t.procedure
      .input(Schema.toStandardSchemaV1(RejectDomainTransferFromAnotherAwsAccountRequestSchema))
      .output(Schema.toStandardSchemaV1(RejectDomainTransferFromAnotherAwsAccountResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
