import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      message_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(MessageCommentEntitySchema).array())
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(MessageCommentEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
