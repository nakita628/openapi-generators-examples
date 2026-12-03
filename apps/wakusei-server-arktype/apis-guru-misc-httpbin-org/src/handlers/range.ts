import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRangeNumbytes = os
  .route({
    method: 'GET',
    path: '/range/{numbytes}',
    tags: ['Dynamic data'],
    summary: 'Streams n random bytes generated with given seed, at given chunk size per packet.',
    successDescription: 'Bytes.',
  })
  .input(
    type({
      numbytes: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
