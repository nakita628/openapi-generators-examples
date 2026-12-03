import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ConceptRelationSchema } from '../components'

const t = initTRPC.create()

export const searchJsonRouter = t.router({
  getSearchJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          fields: Schema.optionalKey(
            Schema.Literals([
              'all',
              'pages',
              'ticker_symbol',
              'links',
              'taxonomy',
              'combinations',
              'geocodes',
              'article_list',
              'scope_notes',
              'search_api_query',
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyright: Schema.optionalKey(Schema.String),
          num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          results: Schema.optionalKey(Schema.Array(ConceptRelationSchema)),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
