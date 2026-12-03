import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRelationalDatabaseParametersRequestSchema,
  GetRelationalDatabaseParametersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseParametersRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseParameters: t.procedure
    .input(Schema.toStandardSchemaV1(GetRelationalDatabaseParametersRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRelationalDatabaseParametersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
