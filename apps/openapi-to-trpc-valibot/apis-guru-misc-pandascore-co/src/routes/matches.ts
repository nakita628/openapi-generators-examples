import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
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
  getMatchesPast: t.procedure
    .input(
      v.object({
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
  getMatchesRunning: t.procedure
    .input(
      v.object({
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
  getMatchesUpcoming: t.procedure
    .input(
      v.object({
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
  getMatchesMatchIdOrSlug: t.procedure
    .input(v.object({ match_id_or_slug: MatchIDOrSlugSchema }))
    .output(MatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchesMatchIdOrSlugOpponents: t.procedure
    .input(v.object({ match_id_or_slug: MatchIDOrSlugSchema }))
    .output(MatchOpponentsObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
