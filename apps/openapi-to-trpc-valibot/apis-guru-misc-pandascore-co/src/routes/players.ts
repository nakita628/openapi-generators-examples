import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FilterOverMatchesSchema,
  FilterOverPlayersSchema,
  MatchesSchema,
  PlayerIDOrSlugSchema,
  PlayerSchema,
  PlayersSchema,
  RangeOverMatchesSchema,
  RangeOverPlayersSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
  SortOverMatchesSchema,
  SortOverPlayersSchema,
} from '../components'

const t = initTRPC.create()

export const playersRouter = t.router({
  getPlayers: t.procedure
    .input(
      v.object({
        filter: v.optional(FilterOverPlayersSchema),
        search: v.optional(SearchOverPlayersSchema),
        sort: v.optional(SortOverPlayersSchema),
        range: v.optional(RangeOverPlayersSchema),
        page: v.optional(
          v.union([
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
            v.strictObject({
              number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
              size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
            }),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
      }),
    )
    .output(PlayersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersPlayerIdOrSlug: t.procedure
    .input(v.object({ player_id_or_slug: PlayerIDOrSlugSchema }))
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersPlayerIdOrSlugMatches: t.procedure
    .input(
      v.object({
        player_id_or_slug: PlayerIDOrSlugSchema,
        filter: v.optional(FilterOverMatchesSchema),
        search: v.optional(SearchOverMatchesSchema),
        sort: v.optional(SortOverMatchesSchema),
        range: v.optional(RangeOverMatchesSchema),
        page: v.optional(
          v.union([
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
            v.strictObject({
              number: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
              size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
            }),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
      }),
    )
    .output(MatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
