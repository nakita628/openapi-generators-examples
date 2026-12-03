import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListSourceLocationsResponseSchema } from '../components'

export const getSourceLocations = os
  .route({
    method: 'GET',
    path: '/sourceLocations',
    description:
      'Lists the source locations for a channel. A source location defines the host server URL, and contains a list of sources.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(v.string()),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListSourceLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
