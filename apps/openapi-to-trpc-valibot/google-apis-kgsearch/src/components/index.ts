import * as v from 'valibot'

export const SearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      '@context': v.pipe(
        v.any(),
        v.description(
          'The local context applicable for the response. See more details at http://www.w3.org/TR/json-ld/#context-definitions.',
        ),
      ),
      '@type': v.pipe(
        v.any(),
        v.description('The schema type of top-level JSON-LD object, e.g. ItemList.'),
      ),
      itemListElement: v.pipe(v.array(v.any()), v.description('The item list of search results.')),
    }),
  ),
  v.description(
    'Response message includes the context and a list of matching results which contain the detail of associated entities.',
  ),
)

export type SearchResponseSchema = v.InferOutput<typeof SearchResponseSchema>
