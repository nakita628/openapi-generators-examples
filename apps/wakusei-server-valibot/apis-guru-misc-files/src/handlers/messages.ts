import { os } from '@orpc/server'
import * as v from 'valibot'
import { MessageEntitySchema } from '../components'

export const getMessages = os
  .route({
    method: 'GET',
    path: '/messages',
    tags: ['messages'],
    summary: 'List Messages',
    description: 'List Messages',
    successDescription: 'A list of Messages objects.',
  })
  .input(
    v.object({
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(MessageEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessages = os
  .route({
    method: 'POST',
    path: '/messages',
    tags: ['messages'],
    summary: 'Create Message',
    description: 'Create Message',
    successStatus: 201,
    successDescription: 'The Messages object.',
  })
  .output(MessageEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesId = os
  .route({
    method: 'GET',
    path: '/messages/{id}',
    tags: ['messages'],
    summary: 'Show Message',
    description: 'Show Message',
    successDescription: 'The Messages object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(MessageEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessagesId = os
  .route({
    method: 'DELETE',
    path: '/messages/{id}',
    tags: ['messages'],
    summary: 'Delete Message',
    description: 'Delete Message',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMessagesId = os
  .route({
    method: 'PATCH',
    path: '/messages/{id}',
    tags: ['messages'],
    summary: 'Update Message',
    description: 'Update Message',
    successDescription: 'The Messages object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(MessageEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
