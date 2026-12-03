import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateRelationalDatabaseRequestSchema,
  UpdateRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128UpdateRelationalDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRelationalDatabaseRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRelationalDatabaseResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
