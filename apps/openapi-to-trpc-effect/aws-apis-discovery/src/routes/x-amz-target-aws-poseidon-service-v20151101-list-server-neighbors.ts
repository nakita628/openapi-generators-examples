import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListServerNeighborsRequestSchema, ListServerNeighborsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101ListServerNeighborsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101ListServerNeighbors: t.procedure
    .input(Schema.toStandardSchemaV1(ListServerNeighborsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListServerNeighborsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
