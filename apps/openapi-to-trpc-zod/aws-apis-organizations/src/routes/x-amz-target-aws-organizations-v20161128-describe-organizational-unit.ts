import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeOrganizationalUnitRequestSchema,
  DescribeOrganizationalUnitResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnit: t.procedure
    .input(DescribeOrganizationalUnitRequestSchema)
    .output(DescribeOrganizationalUnitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
