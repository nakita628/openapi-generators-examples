import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeFindingsRequestSchema, DescribeFindingsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeFindingsRouter = t.router({
  postXAmzTargetInspectorServiceDescribeFindings: t.procedure
    .input(DescribeFindingsRequestSchema)
    .output(DescribeFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
