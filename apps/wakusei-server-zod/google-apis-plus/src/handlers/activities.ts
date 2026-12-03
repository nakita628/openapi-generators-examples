import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActivityFeedSchema,
  ActivitySchema,
  CommentFeedSchema,
  PeopleFeedSchema,
} from '../components'

export const getActivities = os
  .route({
    method: 'GET',
    path: '/activities',
    tags: ['activities'],
    description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      query: z.string(),
      language: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(20),
        )
        .exactOptional(),
      orderBy: z.enum(['best', 'recent']).exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ActivityFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActivitiesActivityId = os
  .route({
    method: 'GET',
    path: '/activities/{activityId}',
    tags: ['activities'],
    description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      activityId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(ActivitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActivitiesActivityIdComments = os
  .route({
    method: 'GET',
    path: '/activities/{activityId}/comments',
    tags: ['comments'],
    description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      activityId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(500),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
    }),
  )
  .output(CommentFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActivitiesActivityIdPeopleCollection = os
  .route({
    method: 'GET',
    path: '/activities/{activityId}/people/{collection}',
    tags: ['people'],
    description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      activityId: z.string(),
      collection: z.enum(['plusoners', 'resharers']),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(PeopleFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
