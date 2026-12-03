import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type({
        'applicationIDs?': type(ApplicationIDsFilterSchema).and(
          type('unknown').describe('Filter applications list by application ID.'),
        ),
        'isArchived?': type(BooleanSchema).and(
          type('unknown').describe('Filter applications list by archival status.'),
        ),
        'waveIDs?': type(WaveIDsFilterSchema).and(
          type('unknown').describe('Filter applications list by wave ID.'),
        ),
      }).describe('Applications list filters.'),
    }),
  )
  .output(ListApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
