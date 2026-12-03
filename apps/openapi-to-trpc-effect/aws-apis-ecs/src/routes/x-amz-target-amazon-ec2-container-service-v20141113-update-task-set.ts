import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTaskSetRequestSchema, UpdateTaskSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskSetRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskSet: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTaskSetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTaskSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
