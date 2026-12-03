import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopInstanceRequestSchema, StopInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128StopInstanceRouter = t.router({
  postXAmzTargetLightsail20161128StopInstance: t.procedure
    .input(Schema.toStandardSchemaV1(StopInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(StopInstanceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
