import { os } from '@orpc/server'
import { type } from 'arktype'
import { APIRequestSchema } from '../components'

export const getActivity = os
  .route({
    method: 'GET',
    path: '/activity',
    tags: ['Activity'],
    summary: 'Retrieve a list of API Requests that have been made.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(APIRequestSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
