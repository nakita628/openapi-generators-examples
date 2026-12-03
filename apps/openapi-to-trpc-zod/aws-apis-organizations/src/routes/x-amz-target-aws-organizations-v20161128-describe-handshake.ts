import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeHandshakeRequestSchema, DescribeHandshakeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeHandshakeRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeHandshake: t.procedure
    .input(DescribeHandshakeRequestSchema)
    .output(DescribeHandshakeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
