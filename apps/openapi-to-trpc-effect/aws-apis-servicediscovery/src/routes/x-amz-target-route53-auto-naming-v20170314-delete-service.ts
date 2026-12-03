import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteServiceRequestSchema, DeleteServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314DeleteServiceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314DeleteService: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteServiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
