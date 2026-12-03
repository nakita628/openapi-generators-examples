import { oc } from '@orpc/contract'
import * as z from 'zod'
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .exactOptional(),
        orderBy: z.enum(['best', 'recent']).exactOptional(),
        pageToken: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        commentId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        orderBy: z.enum(['alphabetical', 'best']).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(PeopleFeedSchema),
}
