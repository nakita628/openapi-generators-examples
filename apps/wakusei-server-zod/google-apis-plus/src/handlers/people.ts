import { os } from '@orpc/server'
import * as z from 'zod'
import { ActivityFeedSchema, PeopleFeedSchema, PersonSchema } from '../components'

export const getPeople = os
  .route({
    method: 'GET',
    path: '/people',
    tags: ['people'],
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
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(PeopleFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleUserId = os
  .route({
    method: 'GET',
    path: '/people/{userId}',
    tags: ['people'],
    description:
      "Get a person's profile. If your app uses scope https://www.googleapis.com/auth/plus.login, this method is guaranteed to return ageRange and language.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      userId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(PersonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleUserIdActivitiesCollection = os
  .route({
    method: 'GET',
    path: '/people/{userId}/activities/{collection}',
    tags: ['activities'],
    description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      userId: z.string(),
      collection: z.literal('public'),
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
  .output(ActivityFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleUserIdPeopleCollection = os
  .route({
    method: 'GET',
    path: '/people/{userId}/people/{collection}',
    tags: ['people'],
    description: 'List all of the people in the specified collection.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      userId: z.string(),
      collection: z.enum(['connected', 'visible']),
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
      orderBy: z.enum(['alphabetical', 'best']).exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(PeopleFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
