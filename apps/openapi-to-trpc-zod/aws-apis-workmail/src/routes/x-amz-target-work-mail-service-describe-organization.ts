import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeOrganizationRequestSchema,
  DescribeOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDescribeOrganizationRouter = t.router({
  postXAmzTargetWorkMailServiceDescribeOrganization: t.procedure
    .input(DescribeOrganizationRequestSchema)
    .output(DescribeOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
