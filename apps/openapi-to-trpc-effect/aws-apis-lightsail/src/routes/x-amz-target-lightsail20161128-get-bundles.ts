import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBundlesRequestSchema, GetBundlesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetBundlesRouter = t.router({
  postXAmzTargetLightsail20161128GetBundles: t.procedure
    .input(Schema.toStandardSchemaV1(GetBundlesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetBundlesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
