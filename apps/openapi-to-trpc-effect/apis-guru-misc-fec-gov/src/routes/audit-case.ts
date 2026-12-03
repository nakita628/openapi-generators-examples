import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const auditCaseRouter = t.router({
  getAuditCase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audit_case_id: Schema.optionalKey(Schema.Array(Schema.String)),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          sub_category_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          min_election_cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          audit_id: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          q: Schema.optionalKey(Schema.Array(Schema.String)),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          max_election_cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          committee_type: Schema.optionalKey(Schema.Array(Schema.String)),
          qq: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          committee_id: Schema.optionalKey(Schema.Array(Schema.String)),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          committee_designation: Schema.optionalKey(Schema.String),
          primary_category_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['-cycle', 'committee_name'])),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
