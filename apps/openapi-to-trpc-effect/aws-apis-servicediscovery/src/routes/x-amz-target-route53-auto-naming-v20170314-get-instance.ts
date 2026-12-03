import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInstanceRequestSchema, GetInstanceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314GetInstanceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314GetInstance: t.procedure
    .input(Schema.toStandardSchemaV1(GetInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
