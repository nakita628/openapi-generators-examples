import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRelationalDatabaseBlueprintsRequestSchema,
  GetRelationalDatabaseBlueprintsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseBlueprints: t.procedure
    .input(Schema.toStandardSchemaV1(GetRelationalDatabaseBlueprintsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRelationalDatabaseBlueprintsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
