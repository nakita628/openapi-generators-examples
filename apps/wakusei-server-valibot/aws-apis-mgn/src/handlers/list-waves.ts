import { os } from '@orpc/server'
import * as v from 'valibot'
import { BooleanSchema, ListWavesResponseSchema, WaveIDsFilterSchema } from '../components'

export const postListWaves = os
  .route({
    method: 'POST',
    path: '/ListWaves',
    description: 'Retrieves all waves or multiple waves by ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              isArchived: v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Filter waves list by archival status.')),
              ]),
              waveIDs: v.intersect([
                WaveIDsFilterSchema,
                v.pipe(v.any(), v.description('Filter waves list by wave ID.')),
              ]),
            }),
          ),
          v.description('Waves list filters.'),
        ),
      ),
    }),
  )
  .output(ListWavesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
