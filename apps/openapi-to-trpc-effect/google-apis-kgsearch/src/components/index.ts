import { Schema } from 'effect'

export const SearchResponseSchema = Schema.Struct({
  '@context': Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The local context applicable for the response. See more details at http://www.w3.org/TR/json-ld/#context-definitions.',
    }),
  ),
  '@type': Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The schema type of top-level JSON-LD object, e.g. ItemList.',
    }),
  ),
  itemListElement: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'The item list of search results.' }),
  ),
}).annotate({
  description:
    'Response message includes the context and a list of matching results which contain the detail of associated entities.',
})

export type SearchResponseSchema = Schema.Schema.Type<typeof SearchResponseSchema>
