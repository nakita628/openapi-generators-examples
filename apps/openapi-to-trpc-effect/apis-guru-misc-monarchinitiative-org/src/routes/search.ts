import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AutocompleteResultsSchema, LayResultsSchema, SearchResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchEntityAutocompleteTerm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          term: Schema.String,
          fq: Schema.optionalKey(Schema.Array(Schema.String)),
          category: Schema.optionalKey(Schema.Array(Schema.String)),
          prefix: Schema.optionalKey(Schema.Array(Schema.String)),
          include_eqs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          boost_fx: Schema.optionalKey(Schema.Array(Schema.String)),
          boost_q: Schema.optionalKey(Schema.Array(Schema.String)),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          start: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          highlight_class: Schema.optionalKey(Schema.String),
          min_match: Schema.optionalKey(Schema.String),
          exclude_groups: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          minimal_tokenizer: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutocompleteResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchEntityHpoPlTerm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          term: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          start: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          phenotype_group: Schema.optionalKey(Schema.String),
          phenotype_group_label: Schema.optionalKey(Schema.String),
          anatomical_system: Schema.optionalKey(Schema.String),
          anatomical_system_label: Schema.optionalKey(Schema.String),
          highlight_class: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LayResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchEntityTerm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          term: Schema.String,
          fq: Schema.optionalKey(Schema.Array(Schema.String)),
          category: Schema.optionalKey(Schema.Array(Schema.String)),
          prefix: Schema.optionalKey(Schema.Array(Schema.String)),
          include_eqs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          boost_fx: Schema.optionalKey(Schema.Array(Schema.String)),
          boost_q: Schema.optionalKey(Schema.Array(Schema.String)),
          taxon: Schema.optionalKey(Schema.Array(Schema.String)),
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          start: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          highlight_class: Schema.optionalKey(Schema.String),
          min_match: Schema.optionalKey(Schema.String),
          exclude_groups: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          minimal_tokenizer: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
