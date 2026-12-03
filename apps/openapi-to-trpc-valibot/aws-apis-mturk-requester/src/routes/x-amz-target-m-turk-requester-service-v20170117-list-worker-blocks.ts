import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListWorkerBlocksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocks: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListWorkerBlocksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
