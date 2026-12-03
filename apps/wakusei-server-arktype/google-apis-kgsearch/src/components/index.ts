import { type } from 'arktype'

export const SearchResponseSchema = type({
  '@context?': type('unknown').describe(
    'The local context applicable for the response. See more details at http://www.w3.org/TR/json-ld/#context-definitions.',
  ),
  '@type?': type('unknown').describe('The schema type of top-level JSON-LD object, e.g. ItemList.'),
  'itemListElement?': type('unknown[]').describe('The item list of search results.'),
}).describe(
  'Response message includes the context and a list of matching results which contain the detail of associated entities.',
)

export type SearchResponseSchema = typeof SearchResponseSchema.infer
