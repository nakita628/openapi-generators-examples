import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateColumnStatisticsForTableRequestSchema,
  UpdateColumnStatisticsForTableResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateColumnStatisticsForTableRouter = t.router({
  postXAmzTargetAWSGlueUpdateColumnStatisticsForTable: t.procedure
    .input(UpdateColumnStatisticsForTableRequestSchema)
    .output(UpdateColumnStatisticsForTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
