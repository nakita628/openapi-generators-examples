import { os } from '@orpc/server'
import * as v from 'valibot'
import { MessageCommentEntitySchema } from '../components'

export const getMessageComments = os
  .route({
    method: 'GET',
    path: '/message_comments',
    tags: ['message_comments'],
    summary: 'List Message Comments',
    description: 'List Message Comments',
    successDescription: 'A list of MessageComments objects.',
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
      message_id: v.pipe(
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
  .output(v.array(MessageCommentEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessageComments = os
  .route({
    method: 'POST',
    path: '/message_comments',
    tags: ['message_comments'],
    summary: 'Create Message Comment',
    description: 'Create Message Comment',
    successStatus: 201,
    successDescription: 'The MessageComments object.',
  })
  .output(MessageCommentEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessageCommentsId = os
  .route({
    method: 'GET',
    path: '/message_comments/{id}',
    tags: ['message_comments'],
    summary: 'Show Message Comment',
    description: 'Show Message Comment',
    successDescription: 'The MessageComments object.',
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
  .output(MessageCommentEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMessageCommentsId = os
  .route({
    method: 'DELETE',
    path: '/message_comments/{id}',
    tags: ['message_comments'],
    summary: 'Delete Message Comment',
    description: 'Delete Message Comment',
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

export const patchMessageCommentsId = os
  .route({
    method: 'PATCH',
    path: '/message_comments/{id}',
    tags: ['message_comments'],
    summary: 'Update Message Comment',
    description: 'Update Message Comment',
    successDescription: 'The MessageComments object.',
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
  .output(MessageCommentEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
