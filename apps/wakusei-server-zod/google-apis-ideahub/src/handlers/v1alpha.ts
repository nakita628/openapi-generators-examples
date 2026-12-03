import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      parent: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
      dismissed: z
        .boolean()
        .meta({ description: 'Whether the topic is dismissed.' })
        .exactOptional(),
      saved: z.boolean().meta({ description: 'Whether the topic is saved.' }).exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      ideas: z
        .array(z.string())
        .meta({ description: 'The Idea IDs for this entry. If empty, topics should be set.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Unique identifier for the idea activity. The name is ignored when creating an idea activity. Format: platforms/{platform}/properties/{property}/ideaActivities/{idea_activity}',
        })
        .exactOptional(),
      topics: z
        .array(z.string())
        .meta({ description: 'The Topic IDs for this entry. If empty, ideas should be set.' })
        .exactOptional(),
      type: z
        .enum([
          'TYPE_UNSPECIFIED',
          'POST_DRAFTED',
          'POST_PUBLISHED',
          'POST_DELETED',
          'POST_UNPUBLISHED',
        ])
        .meta({ description: 'The type of activity performed.' })
        .exactOptional(),
      uri: z.string().meta({ description: 'The uri the activity relates to.' }).exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
