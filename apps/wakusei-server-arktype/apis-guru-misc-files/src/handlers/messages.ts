import { os } from '@orpc/server'
import { type } from 'arktype'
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
      project_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(MessageEntitySchema).array())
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(MessageEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
