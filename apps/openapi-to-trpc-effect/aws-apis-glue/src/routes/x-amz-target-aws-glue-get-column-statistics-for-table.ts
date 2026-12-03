import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetColumnStatisticsForTableRequestSchema,
  GetColumnStatisticsForTableResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetColumnStatisticsForTableRouter = t.router({
  postXAmzTargetAWSGlueGetColumnStatisticsForTable: t.procedure
    .input(Schema.toStandardSchemaV1(GetColumnStatisticsForTableRequestSchema))
    .output(Schema.toStandardSchemaV1(GetColumnStatisticsForTableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
