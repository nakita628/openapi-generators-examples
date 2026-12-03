import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeOrganizationalUnitRequestSchema,
  DescribeOrganizationalUnitResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnit: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeOrganizationalUnitRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeOrganizationalUnitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
