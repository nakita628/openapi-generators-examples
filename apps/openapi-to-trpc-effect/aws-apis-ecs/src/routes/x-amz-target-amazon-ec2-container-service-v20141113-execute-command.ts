import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExecuteCommandRequestSchema, ExecuteCommandResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommandRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommand: t.procedure
    .input(Schema.toStandardSchemaV1(ExecuteCommandRequestSchema))
    .output(Schema.toStandardSchemaV1(ExecuteCommandResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
