import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HeroStatsResponseSchema } from '../components'

const t = initTRPC.create()

export const heroStatsRouter = t.router({
  getHeroStats: t.procedure.output(v.array(HeroStatsResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
