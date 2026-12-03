import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterInstanceRequestSchema, RegisterInstanceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314RegisterInstanceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314RegisterInstance: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
