import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActivityCreateDtoSchema,
  ActivityResponseDtoSchema,
  ActivityStatisticsResponseDtoSchema,
  ReactionLevelSchema,
  ReactionTypeSchema,
} from '../components'

export const getActivities = os
  .route({
    method: 'GET',
    path: '/activities',
    tags: ['Activities'],
    summary: 'List all activities',
    description:
      'Returns a list of activities for the selected asset or album. The activities are returned in sorted order, with the oldest activities appearing first.',
  })
  .input(
    z.object({
      albumId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      assetId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .exactOptional(),
      level: ReactionLevelSchema.exactOptional(),
      type: ReactionTypeSchema.exactOptional(),
      userId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ActivityResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActivities = os
  .route({
    method: 'POST',
    path: '/activities',
    tags: ['Activities'],
    summary: 'Create an activity',
    description: 'Create a like or a comment for an album, or an asset in an album.',
    successStatus: 201,
  })
  .input(ActivityCreateDtoSchema)
  .output(ActivityResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActivitiesStatistics = os
  .route({
    method: 'GET',
    path: '/activities/statistics',
    tags: ['Activities'],
    summary: 'Retrieve activity statistics',
    description: 'Returns the number of likes and comments for a given album or asset in an album.',
  })
  .input(
    z.object({
      albumId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      assetId: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .exactOptional(),
    }),
  )
  .output(ActivityStatisticsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteActivitiesId = os
  .route({
    method: 'DELETE',
    path: '/activities/{id}',
    tags: ['Activities'],
    summary: 'Delete an activity',
    description: 'Removes a like or comment from a given album or asset in an album.',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
