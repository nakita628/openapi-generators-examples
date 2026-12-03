import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(FilterOverMatchesSchema),
          search: Schema.optionalKey(SearchOverMatchesSchema),
          sort: Schema.optionalKey(SortOverMatchesSchema),
          range: Schema.optionalKey(RangeOverMatchesSchema),
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MatchesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchesPast: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(FilterOverMatchesSchema),
          search: Schema.optionalKey(SearchOverMatchesSchema),
          sort: Schema.optionalKey(SortOverMatchesSchema),
          range: Schema.optionalKey(RangeOverMatchesSchema),
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MatchesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchesRunning: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(FilterOverMatchesSchema),
          search: Schema.optionalKey(SearchOverMatchesSchema),
          sort: Schema.optionalKey(SortOverMatchesSchema),
          range: Schema.optionalKey(RangeOverMatchesSchema),
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MatchesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchesUpcoming: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(FilterOverMatchesSchema),
          search: Schema.optionalKey(SearchOverMatchesSchema),
          sort: Schema.optionalKey(SortOverMatchesSchema),
          range: Schema.optionalKey(RangeOverMatchesSchema),
          page: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
              Schema.withDecodingDefault(Effect.succeed(1)),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                size: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(100),
                ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['number', 'size'].includes(key)),
              ),
            ),
          ]),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MatchesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchesMatchIdOrSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ match_id_or_slug: MatchIDOrSlugSchema })))
    .output(Schema.toStandardSchemaV1(MatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchesMatchIdOrSlugOpponents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ match_id_or_slug: MatchIDOrSlugSchema })))
    .output(Schema.toStandardSchemaV1(MatchOpponentsObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
