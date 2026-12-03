import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAccountRequestSchema, DescribeAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeAccountRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeAccount: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
