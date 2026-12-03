import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              applicationIDs: v.intersect([
                ApplicationIDsFilterSchema,
                v.pipe(v.any(), v.description('Filter applications list by application ID.')),
              ]),
              isArchived: v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Filter applications list by archival status.')),
              ]),
              waveIDs: v.intersect([
                WaveIDsFilterSchema,
                v.pipe(v.any(), v.description('Filter applications list by wave ID.')),
              ]),
            }),
          ),
          v.description('Applications list filters.'),
        ),
      ),
    }),
  )
  .output(ListApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
