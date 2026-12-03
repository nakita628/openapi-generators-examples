import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateServiceRequestSchema, CreateServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113CreateServiceRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateService: t.procedure
    .input(Schema.toStandardSchemaV1(CreateServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateServiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
