import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConceptSchema } from '../components'

const t = initTRPC.create()

export const nameRouter = t.router({
  getNameConceptTypeSpecificConceptJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'concept-type': Schema.Literals(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
          'specific-concept': Schema.String,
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
          query: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyright: Schema.optionalKey(Schema.String),
          num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          results: Schema.optionalKey(Schema.Array(ConceptSchema)),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
