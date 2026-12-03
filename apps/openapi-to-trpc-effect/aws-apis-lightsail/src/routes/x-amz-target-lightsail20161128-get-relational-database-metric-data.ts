import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRelationalDatabaseMetricDataRequestSchema,
  GetRelationalDatabaseMetricDataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseMetricDataRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseMetricData: t.procedure
    .input(Schema.toStandardSchemaV1(GetRelationalDatabaseMetricDataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRelationalDatabaseMetricDataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
