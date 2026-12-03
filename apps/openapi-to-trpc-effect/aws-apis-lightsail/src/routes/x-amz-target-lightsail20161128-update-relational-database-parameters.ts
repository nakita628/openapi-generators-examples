import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateRelationalDatabaseParametersRequestSchema,
  UpdateRelationalDatabaseParametersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateRelationalDatabaseParametersRouter = t.router({
  postXAmzTargetLightsail20161128UpdateRelationalDatabaseParameters: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRelationalDatabaseParametersRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRelationalDatabaseParametersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
