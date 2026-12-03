import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateTopicOptionsSchema,
  CreateTopicResponseSuccessSchema,
  GetTopicResponseSuccessSchema,
  ListTopicsResponseSuccessSchema,
  RemoveTopicResponseSuccessSchema,
  UpdateTopicResponseSuccessSchema,
} from '../components'

export const getTopics = os
  .route({ method: 'GET', path: '/topics', tags: ['Topics'], summary: 'Retrieve a list of topics' })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
    }),
  )
  .output(ListTopicsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTopics = os
  .route({
    method: 'POST',
    path: '/topics',
    tags: ['Topics'],
    summary: 'Create a new topic',
    successStatus: 201,
  })
  .input(CreateTopicOptionsSchema)
  .output(CreateTopicResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTopicsId = os
  .route({
    method: 'GET',
    path: '/topics/{id}',
    tags: ['Topics'],
    summary: 'Retrieve a single topic',
  })
  .input(z.object({ id: z.string() }))
  .output(GetTopicResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTopicsId = os
  .route({
    method: 'DELETE',
    path: '/topics/{id}',
    tags: ['Topics'],
    summary: 'Remove an existing topic',
  })
  .input(z.object({ id: z.string() }))
  .output(RemoveTopicResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTopicsId = os
  .route({
    method: 'PATCH',
    path: '/topics/{id}',
    tags: ['Topics'],
    summary: 'Update an existing topic',
  })
  .input(
    z.object({
      id: z.string(),
      name: z
        .string()
        .max(50)
        .meta({ description: 'The name of the topic. Max 50 characters.' })
        .exactOptional(),
      description: z
        .string()
        .max(200)
        .meta({ description: 'A description of the topic. Max 200 characters.' })
        .exactOptional(),
      visibility: z
        .enum(['public', 'private'])
        .meta({ description: 'The visibility of the topic.' })
        .exactOptional(),
    }),
  )
  .output(UpdateTopicResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
