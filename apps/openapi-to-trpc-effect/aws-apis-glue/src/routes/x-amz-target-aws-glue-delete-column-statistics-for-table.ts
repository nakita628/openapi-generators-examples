import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteColumnStatisticsForTableRequestSchema,
  DeleteColumnStatisticsForTableResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteColumnStatisticsForTableRouter = t.router({
  postXAmzTargetAWSGlueDeleteColumnStatisticsForTable: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteColumnStatisticsForTableRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteColumnStatisticsForTableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
