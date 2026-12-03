import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteInstanceRequestSchema, DeleteInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteInstanceRouter = t.router({
  postXAmzTargetLightsail20161128DeleteInstance: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteInstanceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
