import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FilterOverMatchesSchema,
  MatchIDOrSlugSchema,
  MatchOpponentsObjectSchema,
  MatchSchema,
  MatchesSchema,
  RangeOverMatchesSchema,
  SearchOverMatchesSchema,
  SortOverMatchesSchema,
} from '../components'

const t = initTRPC.create()

export const matchesRouter = t.router({
  getMatches: t.procedure
    .input(
      z.object({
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
  getMatchesPast: t.procedure
    .input(
      z.object({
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
  getMatchesRunning: t.procedure
    .input(
      z.object({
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
  getMatchesUpcoming: t.procedure
    .input(
      z.object({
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
  getMatchesMatchIdOrSlug: t.procedure
    .input(z.object({ match_id_or_slug: MatchIDOrSlugSchema }))
    .output(MatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchesMatchIdOrSlugOpponents: t.procedure
    .input(z.object({ match_id_or_slug: MatchIDOrSlugSchema }))
    .output(MatchOpponentsObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
