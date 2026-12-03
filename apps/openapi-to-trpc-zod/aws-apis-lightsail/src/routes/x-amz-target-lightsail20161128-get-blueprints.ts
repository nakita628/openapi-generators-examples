import { initTRPC, TRPCError } from '@trpc/server'
import { GetBlueprintsRequestSchema, GetBlueprintsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetBlueprintsRouter = t.router({
  postXAmzTargetLightsail20161128GetBlueprints: t.procedure
    .input(GetBlueprintsRequestSchema)
    .output(GetBlueprintsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
