import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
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
  .input(type({ id: type('string') }))
  .output(GetTopicResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTopicsId = os
  .route({
    method: 'DELETE',
    path: '/topics/{id}',
    tags: ['Topics'],
    summary: 'Remove an existing topic',
  })
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the topic. Max 50 characters.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('A description of the topic. Max 200 characters.'),
      'visibility?': type("'public' | 'private'").describe('The visibility of the topic.'),
    }),
  )
  .output(UpdateTopicResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
