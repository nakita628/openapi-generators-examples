import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSystemInstanceRequestSchema, GetSystemInstanceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstance: t.procedure
    .input(Schema.toStandardSchemaV1(GetSystemInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSystemInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
