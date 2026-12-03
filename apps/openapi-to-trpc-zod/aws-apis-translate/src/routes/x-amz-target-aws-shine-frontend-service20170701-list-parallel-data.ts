import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListParallelDataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListParallelDataRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListParallelData: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListParallelDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
