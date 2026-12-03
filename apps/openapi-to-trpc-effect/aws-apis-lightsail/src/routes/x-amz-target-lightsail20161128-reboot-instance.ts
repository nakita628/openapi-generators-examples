import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RebootInstanceRequestSchema, RebootInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128RebootInstanceRouter = t.router({
  postXAmzTargetLightsail20161128RebootInstance: t.procedure
    .input(Schema.toStandardSchemaV1(RebootInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(RebootInstanceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
