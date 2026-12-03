import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  HeroDurationsResponseSchema,
  HeroItemPopularityResponseSchema,
  HeroMatchupsResponseSchema,
  HeroObjectResponseSchema,
  HeroPlayersResponseSchema,
  MatchObjectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const heroesRouter = t.router({
  getHeroes: t.procedure.output(z.array(HeroObjectResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHeroesHeroIdMatches: t.procedure
    .input(z.object({ hero_id: z.int() }))
    .output(z.array(MatchObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdMatchups: t.procedure
    .input(z.object({ hero_id: z.int() }))
    .output(z.array(HeroMatchupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdDurations: t.procedure
    .input(z.object({ hero_id: z.int() }))
    .output(z.array(HeroDurationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdPlayers: t.procedure
    .input(z.object({ hero_id: z.int() }))
    .output(z.array(HeroPlayersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdItemPopularity: t.procedure
    .input(z.object({ hero_id: z.int() }))
    .output(HeroItemPopularityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
