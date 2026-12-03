import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteServiceRequestSchema, DeleteServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeleteServiceRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteService: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteServiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
