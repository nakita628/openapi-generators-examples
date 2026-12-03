import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatsEventsListSchema } from '../components'

const t = initTRPC.create()

export const statisticsRouter = t.router({
  postStatistics: t.procedure
    .input(Schema.toStandardSchemaV1(StatsEventsListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
