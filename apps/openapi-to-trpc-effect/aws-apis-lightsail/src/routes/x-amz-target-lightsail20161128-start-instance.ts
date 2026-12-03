import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartInstanceRequestSchema, StartInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128StartInstanceRouter = t.router({
  postXAmzTargetLightsail20161128StartInstance: t.procedure
    .input(Schema.toStandardSchemaV1(StartInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(StartInstanceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
