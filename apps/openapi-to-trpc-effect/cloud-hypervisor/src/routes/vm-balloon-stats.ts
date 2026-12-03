import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BalloonStatsResponseSchema } from '../components'

const t = initTRPC.create()

export const vmBalloonStatsRouter = t.router({
  getVmBalloonStats: t.procedure
    .output(Schema.toStandardSchemaV1(BalloonStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
