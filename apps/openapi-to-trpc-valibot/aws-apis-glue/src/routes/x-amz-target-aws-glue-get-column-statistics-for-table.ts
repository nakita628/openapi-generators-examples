import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetColumnStatisticsForTableRequestSchema,
  GetColumnStatisticsForTableResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetColumnStatisticsForTableRouter = t.router({
  postXAmzTargetAWSGlueGetColumnStatisticsForTable: t.procedure
    .input(GetColumnStatisticsForTableRequestSchema)
    .output(GetColumnStatisticsForTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
