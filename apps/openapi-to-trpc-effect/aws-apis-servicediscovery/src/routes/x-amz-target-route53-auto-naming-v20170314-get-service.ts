import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetServiceRequestSchema, GetServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314GetServiceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314GetService: t.procedure
    .input(Schema.toStandardSchemaV1(GetServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetServiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
