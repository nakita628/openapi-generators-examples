import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SearchResultsSchema, UpdateModelSchema } from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomainsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          domain: Schema.optionalKey(Schema.String),
          zone: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          isDead: Schema.optionalKey(Schema.Boolean),
          A: Schema.optionalKey(Schema.String),
          NS: Schema.optionalKey(Schema.String),
          CNAME: Schema.optionalKey(Schema.String),
          MX: Schema.optionalKey(Schema.String),
          TXT: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsTldZoneId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zone_id: Schema.String,
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          domain: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          isDead: Schema.optionalKey(Schema.Boolean),
          A: Schema.optionalKey(Schema.String),
          NS: Schema.optionalKey(Schema.String),
          CNAME: Schema.optionalKey(Schema.String),
          MX: Schema.optionalKey(Schema.String),
          TXT: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsTldZoneIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zone_id: Schema.String,
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsTldZoneIdSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zone_id: Schema.String,
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          domain: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          isDead: Schema.optionalKey(Schema.Boolean),
          A: Schema.optionalKey(Schema.String),
          NS: Schema.optionalKey(Schema.String),
          CNAME: Schema.optionalKey(Schema.String),
          MX: Schema.optionalKey(Schema.String),
          TXT: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesAdded: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesAddedDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesDeleted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesDeletedDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsUpdatesList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(UpdateModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
