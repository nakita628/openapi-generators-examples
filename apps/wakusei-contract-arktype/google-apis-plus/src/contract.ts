import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        query: type('string'),
        'language?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 20'),
        'orderBy?': type("'best' | 'recent'"),
        'pageToken?': type('string'),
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
      type({
        activityId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        activityId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'pageToken?': type('string'),
        'sortOrder?': type("'ascending' | 'descending'"),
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
      type({
        activityId: type('string'),
        collection: type("'plusoners' | 'resharers'"),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'pageToken?': type('string'),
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
      type({
        commentId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        query: type('string'),
        'language?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'pageToken?': type('string'),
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
      type({
        userId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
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
      type({
        userId: type('string'),
        collection: type("'public'"),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'pageToken?': type('string'),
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
      type({
        userId: type('string'),
        collection: type("'connected' | 'visible'"),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'orderBy?': type("'alphabetical' | 'best'"),
        'pageToken?': type('string'),
      }),
    )
    .output(PeopleFeedSchema),
}
