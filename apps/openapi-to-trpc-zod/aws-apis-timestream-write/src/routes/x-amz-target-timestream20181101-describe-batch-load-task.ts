import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeBatchLoadTaskRequestSchema,
  DescribeBatchLoadTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DescribeBatchLoadTaskRouter = t.router({
  postXAmzTargetTimestream20181101DescribeBatchLoadTask: t.procedure
    .input(DescribeBatchLoadTaskRequestSchema)
    .output(DescribeBatchLoadTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
