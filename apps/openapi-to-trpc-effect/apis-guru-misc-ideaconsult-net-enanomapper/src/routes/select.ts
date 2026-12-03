import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SolrResponseSchema } from '../components'

const t = initTRPC.create()

export const selectRouter = t.router({
  getSelect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          fq: Schema.optionalKey(Schema.String),
          fl: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          wt: Schema.Literals(['json', 'xml', 'csv']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SolrResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSelect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wt: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          facet: Schema.optionalKey(Schema.Struct({})),
          params: Schema.optionalKey(
            Schema.Struct({
              fl: Schema.optionalKey(Schema.Array(Schema.String)),
              rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SolrResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
