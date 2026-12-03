import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      query: v.string(),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      userId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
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
    v.object({
      userId: v.string(),
      collection: v.literal('public'),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      userId: v.string(),
      collection: v.picklist(['connected', 'visible']),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      orderBy: v.optional(v.picklist(['alphabetical', 'best'])),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(PeopleFeedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
