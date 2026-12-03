import { os } from '@orpc/server'
import * as z from 'zod'
import { SchemasSearchResponseSchema } from '../components'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    summary: 'Search models, collections, and docs (beta)',
    description:
      'Search for public models, collections, and docs using a text query.\n\nFor models, the response includes all model data, plus a new `metadata` object with the following fields:\n\n- `generated_description`: A longer and more detailed AI-generated description of the model\n- `tags`: An array of tags for the model\n- `score`: A score for the model\'s relevance to the search query\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  "https://api.replicate.com/v1/search?query=nano+banana"\n```\n\nNote: This search API is currently in beta and may change in future versions.\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().meta({ examples: ['nano banana'] }),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(20)
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .output(SchemasSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
