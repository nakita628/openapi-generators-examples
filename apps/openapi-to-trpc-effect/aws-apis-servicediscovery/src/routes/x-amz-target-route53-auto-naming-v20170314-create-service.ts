import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateServiceRequestSchema, CreateServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314CreateServiceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314CreateService: t.procedure
    .input(Schema.toStandardSchemaV1(CreateServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateServiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
