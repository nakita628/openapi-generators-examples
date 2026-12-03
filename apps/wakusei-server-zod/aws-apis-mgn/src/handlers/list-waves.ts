import { os } from '@orpc/server'
import * as z from 'zod'
import { BooleanSchema, ListWavesResponseSchema, WaveIDsFilterSchema } from '../components'

export const postListWaves = os
  .route({
    method: 'POST',
    path: '/ListWaves',
    description: 'Retrieves all waves or multiple waves by ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .object({
          isArchived: z
            .intersection(
              BooleanSchema,
              z.any().meta({ description: 'Filter waves list by archival status.' }),
            )
            .exactOptional(),
          waveIDs: z
            .intersection(
              WaveIDsFilterSchema,
              z.any().meta({ description: 'Filter waves list by wave ID.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Waves list filters.' })
        .exactOptional(),
    }),
  )
  .output(ListWavesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
