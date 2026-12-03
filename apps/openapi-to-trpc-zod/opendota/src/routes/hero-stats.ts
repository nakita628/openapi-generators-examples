import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HeroStatsResponseSchema } from '../components'

const t = initTRPC.create()

export const heroStatsRouter = t.router({
  getHeroStats: t.procedure.output(z.array(HeroStatsResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
