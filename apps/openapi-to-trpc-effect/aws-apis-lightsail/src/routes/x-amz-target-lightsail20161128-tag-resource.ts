import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceRequestSchema, TagResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128TagResourceRouter = t.router({
  postXAmzTargetLightsail20161128TagResource: t.procedure
    .input(Schema.toStandardSchemaV1(TagResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(TagResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
