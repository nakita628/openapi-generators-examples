import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTaskSetRequestSchema, CreateTaskSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113CreateTaskSetRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateTaskSet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTaskSetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTaskSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
