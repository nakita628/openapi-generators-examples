import { os } from '@orpc/server'
import {
  TagsAllTimeSeriesRequestSchema,
  TagsAllTimeSeriesResponseSchema,
  TagsDeleteRequestSchema,
  TagsDeleteResponseSchema,
  TagsInfoRequestSchema,
  TagsInfoResponseSchema,
  TagsListRequestSchema,
  TagsListResponseSchema,
  TagsTimeSeriesRequestSchema,
  TagsTimeSeriesResponseSchema,
} from '../components'

export const postTagsList = os
  .route({
    method: 'POST',
    path: '/tags/list',
    tags: ['Tags'],
    summary: 'List all user-defined tags',
    description: 'Return all of the user-defined tag information',
    successDescription: 'Success',
  })
  .input(TagsListRequestSchema)
  .output(TagsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsDelete = os
  .route({
    method: 'POST',
    path: '/tags/delete',
    tags: ['Tags'],
    summary: 'Delete a tag permanently',
    description:
      "Deletes a tag permanently. Deleting a tag removes the tag from any messages that have been sent, and also deletes the tag's stats. There is no way to undo this operation, so use it carefully.",
    successDescription: 'Success',
  })
  .input(TagsDeleteRequestSchema)
  .output(TagsDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsInfo = os
  .route({
    method: 'POST',
    path: '/tags/info',
    tags: ['Tags'],
    summary: 'Get detailed information about a tag',
    description:
      'Return more detailed information about a single tag, including aggregates of recent stats',
    successDescription: 'Success',
  })
  .input(TagsInfoRequestSchema)
  .output(TagsInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsTimeSeries = os
  .route({
    method: 'POST',
    path: '/tags/time-series',
    tags: ['Tags'],
    summary: 'Get time series data for a specific tag',
    description: 'Return the recent history (hourly stats for the last 30 days) for a tag',
    successDescription: 'Success',
  })
  .input(TagsTimeSeriesRequestSchema)
  .output(TagsTimeSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsAllTimeSeries = os
  .route({
    method: 'POST',
    path: '/tags/all-time-series',
    tags: ['Tags'],
    summary: 'Get time series data for all tags',
    description: 'Return the recent history (hourly stats for the last 30 days) for all tags',
    successDescription: 'Success',
  })
  .input(TagsAllTimeSeriesRequestSchema)
  .output(TagsAllTimeSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
