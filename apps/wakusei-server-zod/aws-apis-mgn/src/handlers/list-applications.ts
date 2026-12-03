import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApplicationIDsFilterSchema,
  BooleanSchema,
  ListApplicationsResponseSchema,
  WaveIDsFilterSchema,
} from '../components'

export const postListApplications = os
  .route({
    method: 'POST',
    path: '/ListApplications',
    description: 'Retrieves all applications or multiple applications by ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .object({
          applicationIDs: z
            .intersection(
              ApplicationIDsFilterSchema,
              z.any().meta({ description: 'Filter applications list by application ID.' }),
            )
            .exactOptional(),
          isArchived: z
            .intersection(
              BooleanSchema,
              z.any().meta({ description: 'Filter applications list by archival status.' }),
            )
            .exactOptional(),
          waveIDs: z
            .intersection(
              WaveIDsFilterSchema,
              z.any().meta({ description: 'Filter applications list by wave ID.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Applications list filters.' })
        .exactOptional(),
    }),
  )
  .output(ListApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
