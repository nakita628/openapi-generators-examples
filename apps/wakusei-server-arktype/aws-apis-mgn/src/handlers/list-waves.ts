import { os } from '@orpc/server'
import { type } from 'arktype'
import { BooleanSchema, ListWavesResponseSchema, WaveIDsFilterSchema } from '../components'

export const postListWaves = os
  .route({
    method: 'POST',
    path: '/ListWaves',
    description: 'Retrieves all waves or multiple waves by ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type({
        'isArchived?': type(BooleanSchema).and(
          type('unknown').describe('Filter waves list by archival status.'),
        ),
        'waveIDs?': type(WaveIDsFilterSchema).and(
          type('unknown').describe('Filter waves list by wave ID.'),
        ),
      }).describe('Waves list filters.'),
    }),
  )
  .output(ListWavesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
