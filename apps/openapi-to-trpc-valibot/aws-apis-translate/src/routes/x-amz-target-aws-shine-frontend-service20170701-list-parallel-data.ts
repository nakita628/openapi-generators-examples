import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListParallelDataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListParallelDataRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListParallelData: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListParallelDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
