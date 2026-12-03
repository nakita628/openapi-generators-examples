import { os } from '@orpc/server'
import { type } from 'arktype'

export const getUuid = os
  .route({
    method: 'GET',
    path: '/uuid',
    tags: ['UUID Generation'],
    description: 'Generate a random UUID (v4).',
    successDescription: '200  response',
  })
  .input(
    type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUuid = os
  .route({
    method: 'POST',
    path: '/uuid',
    tags: ['UUID Parsing'],
    description: 'Parse a UUID string and return its version and check whether it is valid.',
    successDescription: '200  response',
  })
  .input(type({ uuidstr: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUuidVersionVersion = os
  .route({
    method: 'GET',
    path: '/uuid/version/{version}',
    tags: ['UUID Generation'],
    description: 'Generate a random UUID (v4).',
    successDescription: '200  response',
  })
  .input(
    type({
      version: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type('string'),
      'text?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
