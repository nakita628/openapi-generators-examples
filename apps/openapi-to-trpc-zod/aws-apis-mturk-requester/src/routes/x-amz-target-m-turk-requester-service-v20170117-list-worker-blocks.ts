import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListWorkerBlocksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocks: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListWorkerBlocksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
