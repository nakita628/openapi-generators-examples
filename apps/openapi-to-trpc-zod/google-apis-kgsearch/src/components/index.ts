import * as z from 'zod'

export const SearchResponseSchema = z
  .object({
    '@context': z
      .any()
      .meta({
        description:
          'The local context applicable for the response. See more details at http://www.w3.org/TR/json-ld/#context-definitions.',
      })
      .exactOptional(),
    '@type': z
      .any()
      .meta({ description: 'The schema type of top-level JSON-LD object, e.g. ItemList.' })
      .exactOptional(),
    itemListElement: z
      .array(z.any())
      .meta({ description: 'The item list of search results.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message includes the context and a list of matching results which contain the detail of associated entities.',
  })

export type SearchResponseSchema = z.infer<typeof SearchResponseSchema>
