import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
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
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
  .output(GetTopicResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTopicsId = os
  .route({
    method: 'DELETE',
    path: '/topics/{id}',
    tags: ['Topics'],
    summary: 'Remove an existing topic',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('The name of the topic. Max 50 characters.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.description('A description of the topic. Max 200 characters.'),
        ),
      ),
      visibility: v.optional(
        v.pipe(v.picklist(['public', 'private']), v.description('The visibility of the topic.')),
      ),
    }),
  )
  .output(UpdateTopicResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
