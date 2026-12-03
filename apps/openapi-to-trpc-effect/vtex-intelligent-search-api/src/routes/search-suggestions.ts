import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchSuggestionsSchema } from '../components'

const t = initTRPC.create()

export const searchSuggestionsRouter = t.router({
  getSearchSuggestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchSuggestionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
