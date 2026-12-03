import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetQueryRuntimeStatisticsInputSchema,
  GetQueryRuntimeStatisticsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetQueryRuntimeStatisticsRouter = t.router({
  postXAmzTargetAmazonAthenaGetQueryRuntimeStatistics: t.procedure
    .input(Schema.toStandardSchemaV1(GetQueryRuntimeStatisticsInputSchema))
    .output(Schema.toStandardSchemaV1(GetQueryRuntimeStatisticsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
