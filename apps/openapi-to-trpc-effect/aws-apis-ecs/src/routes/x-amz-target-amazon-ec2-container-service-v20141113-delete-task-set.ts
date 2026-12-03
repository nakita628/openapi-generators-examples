import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTaskSetRequestSchema, DeleteTaskSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskSetRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTaskSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTaskSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
