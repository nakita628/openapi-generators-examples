import { os } from '@orpc/server'
import { type } from 'arktype'
import { BatchIMAddressResponseSchema, IMAddressResponseSchema } from '../components'

export const getRoute = os
  .route({
    method: 'GET',
    path: '/route',
    tags: ['Route'],
    summary: 'Get User IM Address',
    description: 'Get the IM connection address for users',
    successDescription: 'IM connection addresses',
  })
  .input(
    type({
      'intranet?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    }),
  )
  .output(IMAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRouteBatch = os
  .route({
    method: 'POST',
    path: '/route/batch',
    tags: ['Route'],
    summary: 'Batch Get User IM Addresses',
    description: 'Get IM connection addresses for multiple users',
    successDescription: 'Batch IM connection addresses',
  })
  .input(
    type({
      'intranet?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    }),
  )
  .output(type(BatchIMAddressResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
