import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteColumnStatisticsForTableRequestSchema,
  DeleteColumnStatisticsForTableResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteColumnStatisticsForTableRouter = t.router({
  postXAmzTargetAWSGlueDeleteColumnStatisticsForTable: t.procedure
    .input(DeleteColumnStatisticsForTableRequestSchema)
    .output(DeleteColumnStatisticsForTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
