import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListIndicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListIndicesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListIndices: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListIndicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
