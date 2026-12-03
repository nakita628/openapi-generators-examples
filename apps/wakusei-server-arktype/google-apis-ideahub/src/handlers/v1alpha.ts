import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GoogleSearchIdeahubV1alphaIdeaActivitySchema,
  GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema,
  GoogleSearchIdeahubV1alphaListIdeasResponseSchema,
  GoogleSearchIdeahubV1alphaTopicStateSchema,
} from '../components'

export const getV1alphaIdeas = os
  .route({
    method: 'GET',
    path: '/v1alpha/ideas',
    tags: ['ideas'],
    description: 'List ideas for a given Creator and filter and sort options.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'parent?': type('string'),
    }),
  )
  .output(GoogleSearchIdeahubV1alphaListIdeasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1alphaName = os
  .route({
    method: 'PATCH',
    path: '/v1alpha/{name}',
    tags: ['platforms'],
    description: 'Update a topic state resource.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'dismissed?': type('boolean').describe('Whether the topic is dismissed.'),
      'saved?': type('boolean').describe('Whether the topic is saved.'),
    }),
  )
  .output(GoogleSearchIdeahubV1alphaTopicStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alphaParentIdeaActivities = os
  .route({
    method: 'POST',
    path: '/v1alpha/{parent}/ideaActivities',
    tags: ['platforms'],
    description: 'Creates an idea activity entry.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'ideas?': type('string[]').describe(
        'The Idea IDs for this entry. If empty, topics should be set.',
      ),
      'name?': type('string').describe(
        'Unique identifier for the idea activity. The name is ignored when creating an idea activity. Format: platforms/{platform}/properties/{property}/ideaActivities/{idea_activity}',
      ),
      'topics?': type('string[]').describe(
        'The Topic IDs for this entry. If empty, ideas should be set.',
      ),
      'type?': type(
        "'TYPE_UNSPECIFIED' | 'POST_DRAFTED' | 'POST_PUBLISHED' | 'POST_DELETED' | 'POST_UNPUBLISHED'",
      ).describe('The type of activity performed.'),
      'uri?': type('string').describe('The uri the activity relates to.'),
    }),
  )
  .output(GoogleSearchIdeahubV1alphaIdeaActivitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alphaParentIdeas = os
  .route({
    method: 'GET',
    path: '/v1alpha/{parent}/ideas',
    tags: ['platforms'],
    description: 'List ideas for a given Creator and filter and sort options.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleSearchIdeahubV1alphaListIdeasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alphaParentLocales = os
  .route({
    method: 'GET',
    path: '/v1alpha/{parent}/locales',
    tags: ['platforms'],
    description: 'Returns which locales ideas are available in for a given Creator.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
