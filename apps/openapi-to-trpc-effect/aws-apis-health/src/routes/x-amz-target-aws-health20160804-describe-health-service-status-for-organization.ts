import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeHealthServiceStatusForOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationRouter = t.router(
  {
    postXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganization: t.procedure
      .output(Schema.toStandardSchemaV1(DescribeHealthServiceStatusForOrganizationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
