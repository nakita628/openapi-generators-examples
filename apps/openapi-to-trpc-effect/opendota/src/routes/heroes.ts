import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getHeroes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(HeroObjectResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdMatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ hero_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MatchObjectResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdMatchups: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ hero_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HeroMatchupsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdDurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ hero_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HeroDurationsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdPlayers: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ hero_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HeroPlayersResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHeroesHeroIdItemPopularity: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ hero_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(HeroItemPopularityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
