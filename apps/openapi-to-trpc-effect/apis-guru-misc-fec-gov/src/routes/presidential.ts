import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const presidentialRouter = t.router({
  getPresidentialContributionsByCandidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contributor_state: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          election_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-net_receipts'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresidentialContributionsBySize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          election_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          size: Schema.optionalKey(Schema.Array(Schema.Literals([0, 200, 500, 1000, 2000]))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('size'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresidentialContributionsByState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          election_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('-contribution_receipt_amount')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresidentialCoverageEndDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          election_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('candidate_id'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresidentialFinancialSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          election_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-net_receipts'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
