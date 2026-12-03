import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCreateAccountStatusRequestSchema,
  DescribeCreateAccountStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCreateAccountStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCreateAccountStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
