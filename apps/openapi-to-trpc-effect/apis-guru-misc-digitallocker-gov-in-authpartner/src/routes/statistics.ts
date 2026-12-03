import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetStatisticsResponseSchema } from '../components'

const t = initTRPC.create()

export const statisticsRouter = t.router({
  postStatistics1Counts: t.procedure
    .output(Schema.toStandardSchemaV1(GetStatisticsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
