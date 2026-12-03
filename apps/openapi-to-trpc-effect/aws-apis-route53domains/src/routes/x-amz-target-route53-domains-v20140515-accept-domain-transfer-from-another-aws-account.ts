import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcceptDomainTransferFromAnotherAwsAccountRequestSchema,
  AcceptDomainTransferFromAnotherAwsAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountRouter =
  t.router({
    postXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccount: t.procedure
      .input(Schema.toStandardSchemaV1(AcceptDomainTransferFromAnotherAwsAccountRequestSchema))
      .output(Schema.toStandardSchemaV1(AcceptDomainTransferFromAnotherAwsAccountResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
