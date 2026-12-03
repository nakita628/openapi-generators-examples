import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEventDetailsForOrganizationRequestSchema,
  DescribeEventDetailsForOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEventDetailsForOrganizationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEventDetailsForOrganizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
