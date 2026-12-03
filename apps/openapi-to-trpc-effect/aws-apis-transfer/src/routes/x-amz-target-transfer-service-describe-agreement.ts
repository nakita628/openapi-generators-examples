import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAgreementRequestSchema, DescribeAgreementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeAgreementRouter = t.router({
  postXAmzTargetTransferServiceDescribeAgreement: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAgreementRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAgreementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
