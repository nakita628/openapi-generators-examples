import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getHeroes: t.procedure.output(v.array(HeroObjectResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHeroesHeroIdMatches: t.procedure
    .input(v.object({ hero_id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(MatchObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdMatchups: t.procedure
    .input(v.object({ hero_id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(HeroMatchupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdDurations: t.procedure
    .input(v.object({ hero_id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(HeroDurationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdPlayers: t.procedure
    .input(v.object({ hero_id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(HeroPlayersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdItemPopularity: t.procedure
    .input(v.object({ hero_id: v.pipe(v.number(), v.integer()) }))
    .output(HeroItemPopularityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
