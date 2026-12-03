import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInstanceRequestSchema, GetInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstanceRouter = t.router({
  postXAmzTargetLightsail20161128GetInstance: t.procedure
    .input(Schema.toStandardSchemaV1(GetInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetInstanceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
