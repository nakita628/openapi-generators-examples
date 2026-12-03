import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopTaskRequestSchema, StopTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113StopTaskRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113StopTask: t.procedure
    .input(Schema.toStandardSchemaV1(StopTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(StopTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
