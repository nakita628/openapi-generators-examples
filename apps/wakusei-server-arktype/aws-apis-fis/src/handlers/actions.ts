import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetActionResponseSchema, ListActionsResponseSchema } from '../components'

export const getActionsId = os
  .route({
    method: 'GET',
    path: '/actions/{id}',
    description: 'Gets information about the specified FIS action.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(GetActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActions = os
  .route({
    method: 'GET',
    path: '/actions',
    description: 'Lists the available FIS actions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    }),
  )
  .output(ListActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
