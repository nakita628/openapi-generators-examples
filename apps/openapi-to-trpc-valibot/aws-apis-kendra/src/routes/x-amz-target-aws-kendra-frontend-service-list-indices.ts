import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListIndicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListIndicesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListIndices: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListIndicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
