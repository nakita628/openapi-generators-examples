import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AutocompleteSearchSuggestionsSchema } from '../components'

const t = initTRPC.create()

export const autocompleteSuggestionsRouter = t.router({
  getAutocompleteSuggestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutocompleteSearchSuggestionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
