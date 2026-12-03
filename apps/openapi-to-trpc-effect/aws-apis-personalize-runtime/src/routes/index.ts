import { initTRPC } from '@trpc/server'
import { personalizeRankingRouter } from './personalize-ranking'
import { recommendationsRouter } from './recommendations'

const t = initTRPC.create()

export const appRouter = t.router({
  personalizeRanking: personalizeRankingRouter,
  recommendations: recommendationsRouter,
})
