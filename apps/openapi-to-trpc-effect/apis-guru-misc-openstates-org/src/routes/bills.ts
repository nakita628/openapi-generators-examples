import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BillIncludeSchema, BillListSchema, BillSchema, BillSortOptionSchema } from '../components'

const t = initTRPC.create()

export const billsRouter = t.router({
  getBills: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jurisdiction: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by jurisdiction name or ID.' }),
          ),
          session: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by session identifier.' }),
          ),
          chamber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by chamber of origination.' }),
          ),
          identifier: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Filter to only include bills with this identifier.' }),
          classification: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter by classification, e.g. bill or resolution',
            }),
          ),
          subject: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Filter by one or more subjects.' }),
          updated_since: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter to only include bills with updates since a given date.',
            }),
          ),
          created_since: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter to only include bills created since a given date.',
            }),
          ),
          action_since: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter to only include bills with an action since a given date.',
            }),
          ),
          sort: BillSortOptionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('updated_desc')),
          ).annotate({ description: 'Desired sort order for bill results.' }),
          sponsor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter to only include bills sponsored by a given name or person ID.',
            }),
          ),
          sponsor_classification: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter matched sponsors to only include particular types of sponsorships.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by full text search term.' }),
          ),
          include: Schema.Array(BillIncludeSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Additional information to include in response.' }),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          apikey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillsOcdBillOpenstatesBillId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          openstates_bill_id: Schema.String,
          include: Schema.Array(BillIncludeSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          apikey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillsJurisdictionSessionBillId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jurisdiction: Schema.String,
          session: Schema.String,
          bill_id: Schema.String,
          include: Schema.Array(BillIncludeSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          apikey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
