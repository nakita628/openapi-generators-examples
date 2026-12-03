import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActivityFeedSchema,
  ActivitySchema,
  CommentFeedSchema,
  CommentSchema,
  PeopleFeedSchema,
  PersonSchema,
} from './components'

export const contract = {
  getActivities: oc
    .route({
      method: 'GET',
      path: '/activities',
      tags: ['activities'],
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
            v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(20),
          ),
        ),
        orderBy: v.optional(v.picklist(['best', 'recent'])),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ActivityFeedSchema),
  getActivitiesActivityId: oc
    .route({
      method: 'GET',
      path: '/activities/{activityId}',
      tags: ['activities'],
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        activityId: v.string(),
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
    .output(ActivitySchema),
  getActivitiesActivityIdComments: oc
    .route({
      method: 'GET',
      path: '/activities/{activityId}/comments',
      tags: ['comments'],
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        activityId: v.string(),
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
            v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(500),
          ),
        ),
        pageToken: v.optional(v.string()),
        sortOrder: v.optional(v.picklist(['ascending', 'descending'])),
      }),
    )
    .output(CommentFeedSchema),
  getActivitiesActivityIdPeopleCollection: oc
    .route({
      method: 'GET',
      path: '/activities/{activityId}/people/{collection}',
      tags: ['people'],
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        activityId: v.string(),
        collection: v.picklist(['plusoners', 'resharers']),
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
    .output(PeopleFeedSchema),
  getCommentsCommentId: oc
    .route({
      method: 'GET',
      path: '/comments/{commentId}',
      tags: ['comments'],
      description: 'Shut down. See https://developers.google.com/+/api-shutdown for more details.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        commentId: v.string(),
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
    .output(CommentSchema),
  getPeople: oc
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
    .output(PeopleFeedSchema),
  getPeopleUserId: oc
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
    .output(PersonSchema),
  getPeopleUserIdActivitiesCollection: oc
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
    .output(ActivityFeedSchema),
  getPeopleUserIdPeopleCollection: oc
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
    .output(PeopleFeedSchema),
}
