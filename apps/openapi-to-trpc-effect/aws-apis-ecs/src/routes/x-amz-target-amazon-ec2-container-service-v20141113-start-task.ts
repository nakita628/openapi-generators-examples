import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartTaskRequestSchema, StartTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113StartTaskRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113StartTask: t.procedure
    .input(Schema.toStandardSchemaV1(StartTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(StartTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
