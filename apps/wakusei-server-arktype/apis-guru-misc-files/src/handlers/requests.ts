import { os } from '@orpc/server'
import { type } from 'arktype'
import { RequestEntitySchema } from '../components'

export const getRequests = os
  .route({
    method: 'GET',
    path: '/requests',
    tags: ['requests'],
    summary: 'List Requests',
    description: 'List Requests',
    successDescription: 'A list of Requests objects.',
  })
  .input(
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'path?': type('string'),
    }),
  )
  .output(type(RequestEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRequests = os
  .route({
    method: 'POST',
    path: '/requests',
    tags: ['requests'],
    summary: 'Create Request',
    description: 'Create Request',
    successStatus: 201,
    successDescription: 'The Requests object.',
  })
  .output(RequestEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsFoldersPath = os
  .route({
    method: 'GET',
    path: '/requests/folders/{path}',
    tags: ['requests'],
    summary: 'List Requests',
    description: 'List Requests',
    successDescription: 'A list of Requests objects.',
  })
  .input(
    type({
      path: type('string'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(RequestEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRequestsId = os
  .route({
    method: 'DELETE',
    path: '/requests/{id}',
    tags: ['requests'],
    summary: 'Delete Request',
    description: 'Delete Request',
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
