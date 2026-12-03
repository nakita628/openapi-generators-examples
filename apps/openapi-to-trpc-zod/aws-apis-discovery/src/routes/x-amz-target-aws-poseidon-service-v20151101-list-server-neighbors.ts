import { initTRPC, TRPCError } from '@trpc/server'
import { ListServerNeighborsRequestSchema, ListServerNeighborsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101ListServerNeighbors: t.procedure
    .input(ListServerNeighborsRequestSchema)
    .output(ListServerNeighborsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
