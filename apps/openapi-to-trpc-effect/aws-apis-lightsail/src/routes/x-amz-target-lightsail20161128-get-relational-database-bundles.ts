import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRelationalDatabaseBundlesRequestSchema,
  GetRelationalDatabaseBundlesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseBundlesRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseBundles: t.procedure
    .input(Schema.toStandardSchemaV1(GetRelationalDatabaseBundlesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRelationalDatabaseBundlesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
