import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRelationalDatabaseBlueprintsRequestSchema,
  GetRelationalDatabaseBlueprintsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseBlueprints: t.procedure
    .input(GetRelationalDatabaseBlueprintsRequestSchema)
    .output(GetRelationalDatabaseBlueprintsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
