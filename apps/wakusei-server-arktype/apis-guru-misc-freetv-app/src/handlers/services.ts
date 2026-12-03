import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiResponseSchema } from '../components'

export const getServices = os
  .route({
    method: 'GET',
    path: '/services',
    summary: 'Query the latest news',
    description: 'Get the current latest news to user',
  })
  .input(
    type({
      mobile: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      funcs: type("'getLatestNewsForChatGPT'"),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
