import { os } from '@orpc/server'
import { type } from 'arktype'
import { ClickwrapEntitySchema } from '../components'

export const getClickwraps = os
  .route({
    method: 'GET',
    path: '/clickwraps',
    tags: ['clickwraps'],
    summary: 'List Clickwraps',
    description: 'List Clickwraps',
    successDescription: 'A list of Clickwraps objects.',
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
    }),
  )
  .output(type(ClickwrapEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClickwraps = os
  .route({
    method: 'POST',
    path: '/clickwraps',
    tags: ['clickwraps'],
    summary: 'Create Clickwrap',
    description: 'Create Clickwrap',
    successStatus: 201,
    successDescription: 'The Clickwraps object.',
  })
  .output(ClickwrapEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClickwrapsId = os
  .route({
    method: 'GET',
    path: '/clickwraps/{id}',
    tags: ['clickwraps'],
    summary: 'Show Clickwrap',
    description: 'Show Clickwrap',
    successDescription: 'The Clickwraps object.',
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
  .output(ClickwrapEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClickwrapsId = os
  .route({
    method: 'DELETE',
    path: '/clickwraps/{id}',
    tags: ['clickwraps'],
    summary: 'Delete Clickwrap',
    description: 'Delete Clickwrap',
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

export const patchClickwrapsId = os
  .route({
    method: 'PATCH',
    path: '/clickwraps/{id}',
    tags: ['clickwraps'],
    summary: 'Update Clickwrap',
    description: 'Update Clickwrap',
    successDescription: 'The Clickwraps object.',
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
  .output(ClickwrapEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
