import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateColumnStatisticsForTableRequestSchema,
  UpdateColumnStatisticsForTableResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateColumnStatisticsForTableRouter = t.router({
  postXAmzTargetAWSGlueUpdateColumnStatisticsForTable: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateColumnStatisticsForTableRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateColumnStatisticsForTableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
