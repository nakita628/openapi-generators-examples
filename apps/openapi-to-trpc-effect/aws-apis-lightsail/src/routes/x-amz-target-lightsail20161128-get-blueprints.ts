import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBlueprintsRequestSchema, GetBlueprintsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetBlueprintsRouter = t.router({
  postXAmzTargetLightsail20161128GetBlueprints: t.procedure
    .input(Schema.toStandardSchemaV1(GetBlueprintsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetBlueprintsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
