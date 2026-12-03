import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRegionsRequestSchema, GetRegionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRegionsRouter = t.router({
  postXAmzTargetLightsail20161128GetRegions: t.procedure
    .input(Schema.toStandardSchemaV1(GetRegionsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRegionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
