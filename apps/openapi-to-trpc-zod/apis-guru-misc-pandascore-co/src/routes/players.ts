import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        filter: FilterOverPlayersSchema.exactOptional(),
        search: SearchOverPlayersSchema.exactOptional(),
        sort: SortOverPlayersSchema.exactOptional(),
        range: RangeOverPlayersSchema.exactOptional(),
        page: z
          .xor([
            z.int().min(1).default(1),
            z.strictObject({
              number: z.int().min(1).default(1).exactOptional(),
              size: z.int().min(1).max(100).default(50).exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).max(100).default(50).exactOptional(),
      }),
    )
    .output(PlayersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersPlayerIdOrSlug: t.procedure
    .input(z.object({ player_id_or_slug: PlayerIDOrSlugSchema }))
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersPlayerIdOrSlugMatches: t.procedure
    .input(
      z.object({
        player_id_or_slug: PlayerIDOrSlugSchema,
        filter: FilterOverMatchesSchema.exactOptional(),
        search: SearchOverMatchesSchema.exactOptional(),
        sort: SortOverMatchesSchema.exactOptional(),
        range: RangeOverMatchesSchema.exactOptional(),
        page: z
          .xor([
            z.int().min(1).default(1),
            z.strictObject({
              number: z.int().min(1).default(1).exactOptional(),
              size: z.int().min(1).max(100).default(50).exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).max(100).default(50).exactOptional(),
      }),
    )
    .output(MatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
