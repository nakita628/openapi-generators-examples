import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HeroStatsResponseSchema } from '../components'

const t = initTRPC.create()

export const heroStatsRouter = t.router({
  getHeroStats: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(HeroStatsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
